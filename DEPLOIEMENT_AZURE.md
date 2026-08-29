# Héberger English Boost sur Azure

> **Projet indépendant.** English Boost n'a aucun lien avec le logiciel du cabinet ni
> avec le site internet de Venture Avocats : pas de code commun, pas de données
> communes, pas de CI commune. Il se déploie sur ses propres ressources.

Le site est **100 % statique** (aucun serveur, aucune base, aucune API) : il se pose
tel quel sur n'importe quel hébergement de fichiers. Deux services Azure conviennent,
le premier est recommandé.

> ⚠️ Ces commandes créent des ressources dans l'abonnement Azure du cabinet.
> Elles doivent être lancées par une personne disposant des droits sur cet abonnement.
> Les valeurs `<...>` sont à remplacer ; les noms de ressources ci-dessous sont des
> suggestions.

---

## Option A — Azure Static Web Apps (recommandée)

Gratuit (référence *Free*), HTTPS et certificat inclus, domaine personnalisé possible,
CDN mondial. C'est exactement le cas d'usage prévu par ce service.

### A.1 Créer la ressource (une seule fois)

```bash
az login
az account set --subscription "<nom ou identifiant de l'abonnement>"

az group create \
  --name rg-anglais-lycee \
  --location westeurope

az staticwebapp create \
  --name swa-english-boost \
  --resource-group rg-anglais-lycee \
  --location westeurope \
  --sku Free
```

> `--location` doit être une région Static Web Apps : `westeurope`, `northeurope`,
> `centralus`, `eastus2`, `westus2` ou `eastasia`. `westeurope` garde les données en Europe.

Récupérer l'adresse publique :

```bash
az staticwebapp show \
  --name swa-english-boost --resource-group rg-anglais-lycee \
  --query defaultHostname -o tsv
# → quelque-chose-de-ce-genre.1.azurestaticapps.net
```

### A.2 Publier le site — méthode 1 : à la main, sans toucher au dépôt

La plus rapide, et elle ne modifie ni le dépôt ni la CI. À relancer à chaque mise à jour.

```bash
# Jeton de déploiement de la ressource
TOKEN=$(az staticwebapp secrets list \
  --name swa-english-boost --resource-group rg-anglais-lycee \
  --query properties.apiKey -o tsv)

# Publication du dossier du site
npx --yes @azure/static-web-apps-cli@latest deploy ./anglais-lycee \
  --deployment-token "$TOKEN" \
  --env production
```

### A.3 Automatiser les mises à jour (facultatif)

Ce site est un **projet distinct** : il n'a pas vocation à être déployé depuis le dépôt
du logiciel du cabinet, et aucun workflow n'y est installé. Quand le site aura son
propre dépôt, on pourra y ajouter un workflow GitHub Actions utilisant l'action
`Azure/static-web-apps-deploy@v1` avec le jeton ci-dessus en secret
`AZURE_STATIC_WEB_APPS_API_TOKEN`. En attendant, la commande `swa deploy` du A.2
suffit et prend quelques secondes.

### A.4 Domaine personnalisé (facultatif)

Par exemple `anglais.venture-avocats.com` :

1. Chez le gestionnaire DNS du domaine, créer un **CNAME** `anglais` pointant vers le
   `defaultHostname` obtenu plus haut.
2. Puis :
   ```bash
   az staticwebapp hostname set \
     --name swa-english-boost --resource-group rg-anglais-lycee \
     --hostname anglais.venture-avocats.com
   ```
Le certificat HTTPS est émis et renouvelé automatiquement par Azure.

---

## Option B — Azure Storage, site statique

Alternative si l'on préfère rester sur un compte de stockage. Coût de l'ordre de
quelques centimes par mois. HTTPS fourni sur l'adresse `*.web.core.windows.net` ;
un domaine personnalisé en HTTPS demande en plus Azure Front Door ou un CDN.

```bash
az group create --name rg-anglais-lycee --location westeurope

# Le nom du compte doit être unique au monde, 3 à 24 caractères, minuscules et chiffres
az storage account create \
  --name stanglaislycee<suffixe> \
  --resource-group rg-anglais-lycee \
  --location westeurope \
  --sku Standard_LRS --kind StorageV2 \
  --allow-blob-public-access true \
  --min-tls-version TLS1_2

az storage blob service-properties update \
  --account-name stanglaislycee<suffixe> \
  --static-website --index-document index.html --404-document index.html

az storage blob upload-batch \
  --account-name stanglaislycee<suffixe> \
  --source ./anglais-lycee --destination '$web' --overwrite \
  --exclude-pattern "dist/*"

az storage account show \
  --name stanglaislycee<suffixe> --resource-group rg-anglais-lycee \
  --query primaryEndpoints.web -o tsv
```

Pour les mises à jour, il suffit de relancer la commande `upload-batch`.

---

## Fichiers à publier

Le dossier `anglais-lycee/` en entier, à l'exception de `dist/` (versions générées),
`build.py` et des fichiers Markdown — leur présence est sans conséquence, ils ne sont
simplement pas utiles au site.

```
index.html
staticwebapp.config.json     en-têtes de sécurité et de cache (Static Web Apps)
assets/css/style.css
assets/js/*.js
```

## Sécurité

`staticwebapp.config.json` applique une politique CSP stricte : le site ne charge que
ses propres fichiers, plus les polices Google Fonts. Il n'émet aucune requête réseau et
ne stocke la progression de l'élève que dans le navigateur (`localStorage`). Aucune
donnée du cabinet n'est concernée.

Si l'on souhaitait **restreindre l'accès** au lieu de le rendre public, Static Web Apps
sait exiger une authentification Entra ID via une règle `allowedRoles` dans
`staticwebapp.config.json` — à demander si le besoin se présente.
