# Modificações: Servidor Separado para Podcast "Valorant Esportes BR"

## Objetivo
Criar um **localhost separado** (porta 3001) para o podcast "Valorant Esportes BR", mantendo o original (flow, porta 3000). Permite rodar múltiplos canais independentes.

## Estrutura Original
```
porta 3000: /api/list (todos podcasts.json)
           /api/podcasts?podcast=flow (filtrado)
```

## Modificações Implementadas

### 1. **Novo JSON dedicado** (`src/repositories/valorant-podcasts.json`)
5 episódios Valorant BR:
```json
[
  {"podcastName":"valorant-esportes-br","episode":"Ep 1","videoId":"valbr001","title":"Panorama...","categories":["esports","valorant","brasil"]},
  // ... 4 mais
]
```

### 2. **App e Server dedicados** (`src/podcasts/`)
- `valorant-app.ts`: Cópia de app.ts (rotas /api/list, /api/podcasts).
- `valorant-server.ts`: Server HTTP porta 3001.

### 3. **Repositório adaptado** (`src/repositories/podcasts-repository.ts`)
```
pathData = "valorant-podcasts.json"  // Agora lê só Valorant
```

### 4. **Novo script npm** (`package.json`)
```
"start:valorant": "set PORT=3001 && tsx --env-file=.env src/podcasts/valorant-server.ts"
```

### 5. **Config TS corrigida** (`tsconfig.json`)
Adicionado `types: ["node"]` para imports `node:http`, `node:fs`.

## Como Rodar
```
Terminal 1: npm run start:dev     # Flow :3000
Terminal 2: npm run start:valorant # Valorant :3001
```

## Links Funcionais
| Descrição | Flow (:3000) | Valorant (:3001) |
|-----------|--------------|------------------|
| Lista completa | [api/list](http://localhost:3000/api/list) | [api/list](http://localhost:3001/api/list) |
| Filtro | [?podcast=flow](http://localhost:3000/api/podcasts?podcast=flow) | [?filter=esports](http://localhost:3001/api/podcasts?filter=esports) |

## Benefícios
- **Separação total**: JSONs independentes, portas separadas.
- **Escalável**: Copie pattern para novos podcasts.
- **Arquitetura preservada**: Mesmas camadas (routes → controllers → services → repo).




