# SGDC

O SGDC é um sistema de gerenciamento de doações de alimento com estabelecimento metas e registro de doações.

## Como rodar o projeto localmente

### Dependências

**Versão do Node**: 24.16.0  
**Versão MySQL**: 8.0

### Front-end

Instalação de dependências e rodar aplicação no modo desenvolvimento.

```
npm i
npm run dev
```

### Back-end

O front-end espera que o back-end rode sempre na porta `3004`.  
Copiar e configurar o arquivo `.env` dentro da pasta `backend` com todas as variáveis exemplificadas no `.env.example`.
Instalar dependências e rodar aplicação.

```
npm i
npm run start
```

#### Proteção contra conflitos Git não resolvidos

Para impedir commits com marcadores de conflito, configure o hook local uma vez:

```
git config core.hooksPath .githooks
```

O GitHub Actions também verifica os arquivos em cada push e pull request. Para impedir que um pull request com essa verificação falhando seja integrado, configure a proteção da branch `main` no GitHub para exigir o status `Conflict marker check / Check for unresolved merge conflicts`.

#### Exemplo Variáveis de Ambiente

```
PORT=0000                           # Porta que o Back-end vai rodar. Use 3004
FRONTEND_URL=http://frontend.url    # Origin(s) do front-end para CORS; use URLs exatas (sem caminho), separadas por vírgula. Padrão do Vite: http://localhost:5173

# O banco usado deve ser o MySQL na versão 8.0
DB_HOST=XXXX                        # host do banco de dados
DB_PORT=XXXX                        # porta do banco de dados
DB_NAME=XXXX                        # nome do banco de dados criado
DB_USER=XXXX                        # usuário do banco de dados
DB_PASSWORD=XXXX                    # senha do usuário de banco de dados
```

#### Guia de Migração do Banco de Dados

Antes de executar os arquivos SQLs, deve-se criar um banco de dados com o nome configurado no `.env`.

1. Rode `allocation_types.sql`
2. Rode `cities.sql`
3. Rode `beneficiaries.sql`
4. Rode `donors.sql`
5. Rode `migration_add_email_age_to_donors.sql`
6. Rode `families.sql`
7. Rode `measuring_units.sql`
8. Rode `products.sql`
9. Rode `migration_products_current_schema.sql` para alinhar produtos em bancos existentes
10. Rode `sala.sql`
11. Rode `volunteers.sql`
12. Rode `allocations.sql`
13. Rode `in_stock_products.sql`
14. Rode `collections.sql`
15. Rode `in_stock_products_discard.sql`
