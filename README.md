# 📚 Gerenciador de Tarefas - Documentação Wiki

> Uma aplicação web completa para gerenciamento de tarefas, desenvolvida como desafio técnico júnior com boas práticas profissionais.

## 📖 Índice de Conteúdos

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Arquitetura Técnica](#arquitetura-técnica)
- [Começando](#começando)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API REST](#api-rest)
- [Configuração](#configuração)
- [Guia de Desenvolvimento](#guia-de-desenvolvimento)
- [Melhorias Futuras](#melhorias-futuras)
- [Suporte](#suporte)

---

## Visão Geral

| Aspecto | Detalhe |
|--------|--------|
| **Tipo** | Aplicação Web Full Stack |
| **Nível** | Júnior (com boas práticas) |
| **Frontend** | Angular 17 |
| **Backend** | ASP.NET Core 8 |
| **Status** | ✅ Pronto para Produção |

---

## Funcionalidades

### ✅ Funcionalidades Obrigatórias

- [x] **CRUD Completo**: Criar, listar, editar e excluir tarefas
- [x] **Integração REST**: Comunicação front-end/back-end via API
- [x] **Persistência de Dados**: Entity Framework Core com SQL Server/In-Memory
- [x] **Validação de Dados**: Campos obrigatórios e tipos validados

### 🎯 Funcionalidades Extras Implementadas

| Funcionalidade | Status | Descrição |
|---|---|---|
| Busca em Tempo Real | ✅ | Filtrar por título e descrição |
| Filtros Avançados | ✅ | Por status (Pendente/Concluída) |
| Ordenação Dinâmica | ✅ | Por data de criação ou título |
| Tema Escuro/Claro | ✅ | Toggle com persistência local |
| Design Responsivo | ✅ | Otimizado para mobile, tablet e desktop |
| Feedback Visual | ✅ | Loading states e mensagens de ação |
| Logs Estruturados | ✅ | Monitoramento com ILogger |
| Documentação API | ✅ | Swagger/OpenAPI integrado |
| Suporte a Idiomas | ✅ | PT-BR, EN, FR |

---

## Arquitetura Técnica

### 🛠️ Stack Tecnológico

**Frontend**
- ![Angular](https://img.shields.io/badge/Angular-17-DD0031?style=flat) Standalone Components
- ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat) Tipagem estática
- ![RxJS](https://img.shields.io/badge/RxJS-7-EC4899?style=flat) Programação Reativa
- CSS com variáveis de tema

**Backend**
- ![.NET](https://img.shields.io/badge/.NET-8-512BD4?style=flat) ASP.NET Core Web API
- ![EF Core](https://img.shields.io/badge/EF%20Core-8-512BD4?style=flat) ORM
- ![C#](https://img.shields.io/badge/C%23-11-239120?style=flat) Linguagem

**Banco de Dados**
- SQL Server / LocalDB
- In-Memory (desenvolvimento)

### Diagrama de Arquitetura

```
┌─────────────────────────────────────────────────────┐
│                   Cliente (Angular)                  │
│  ┌────────┬──────────┬────────┬──────────────┐      │
│  │ Componentes │ Services │ Models │ Styling  │      │
│  └────────┴──────────┴────────┴──────────────┘      │
└─────────────────────────────────────────────────────┘
                        ↕ HTTP/REST
┌─────────────────────────────────────────────────────┐
│              Backend (ASP.NET Core)                   │
│  ┌─────────────┬─────────────┬─────────────┐        │
│  │ Controllers │   Models    │   Services  │        │
│  └─────────────┴─────────────┴─────────────┘        │
│  ┌──────────────────────────────┐                   │
│  │   Validação & Logs           │                   │
│  └──────────────────────────────┘                   │
└─────────────────────────────────────────────────────┘
                        ↕ EF Core
┌─────────────────────────────────────────────────────┐
│          Banco de Dados (SQL Server)                 │
│  ┌────────────────────────────────┐                 │
│  │    Tabela: Tasks               │                 │
│  └────────────────────────────────┘                 │
└─────────────────────────────────────────────────────┘
```

---

## Começando

### 📋 Pré-requisitos

| Software | Versão | Download |
|----------|--------|----------|
| .NET SDK | 8.0 ou superior | [Download .NET](https://dotnet.microsoft.com) |
| Node.js | 18.0 ou superior | [Download Node.js](https://nodejs.org) |
| npm | 9.0 ou superior | Incluído no Node.js |
| Git | Qualquer versão | [Download Git](https://git-scm.com) |

### 🚀 Quickstart (5 minutos)

#### 1️⃣ Clonar o Repositório
```bash
git clone <seu-repositorio>
cd TaskManager
```

#### 2️⃣ Iniciar o Backend
```bash
cd Backend
dotnet restore
dotnet build
dotnet run
```
✅ API em: http://localhost:5000
📖 Swagger em: http://localhost:5000/swagger

#### 3️⃣ Iniciar o Frontend
```bash
cd ../Frontend
npm install
npm start
```
✅ Aplicação em: http://localhost:4200

#### 4️⃣ Abrir no Navegador
Acesse: **http://localhost:4200**

---

## Estrutura do Projeto

### 📁 Visão Geral

```
TaskManager/
├── 📂 Backend/                          # API ASP.NET Core
│   ├── 📂 Controllers/
│   │   └── TasksController.cs          # Endpoints REST
│   ├── 📂 Models/
│   │   └── Task.cs                     # Entidade com validações
│   ├── 📂 Data/
│   │   └── TaskContext.cs              # DbContext
│   ├── 📄 Program.cs                   # Configuração da aplicação
│   ├── 📄 appsettings.json            # Configurações
│   └── 📄 TaskManagerApi.csproj       # Arquivo do projeto
│
├── 📂 Frontend/                         # Aplicação Angular
│   ├── 📂 src/
│   │   ├── 📂 app/
│   │   │   ├── 📂 tasks/              # Component de listagem
│   │   │   │   ├── tasks.component.ts
│   │   │   │   ├── tasks.component.html
│   │   │   │   └── tasks.component.css
│   │   │   ├── 📂 task-form/          # Component de criar/editar
│   │   │   │   ├── task-form.component.ts
│   │   │   │   └── task-form.component.html
│   │   │   ├── 📂 services/
│   │   │   │   ├── task.service.ts    # API calls
│   │   │   │   ├── theme.service.ts   # Tema dark/light
│   │   │   │   └── language.service.ts # i18n
│   │   │   ├── 📂 models/
│   │   │   │   └── task.interface.ts
│   │   │   ├── app.component.*        # Layout principal
│   │   │   └── app.routes.ts          # Roteamento
│   │   ├── 📄 styles.css             # Estilos globais
│   │   └── 📄 main.ts                # Entry point
│   ├── 📄 package.json
│   └── 📄 angular.json               # Configuração Angular
│
└── 📄 README.md                        # Esta documentação
```

### 🔑 Arquivos Essenciais

#### Backend

| Arquivo | Responsabilidade |
|---------|------------------|
| `TasksController.cs` | Define endpoints REST (GET, POST, PUT, DELETE) |
| `Task.cs` | Modelo com DataAnnotations para validação |
| `TaskContext.cs` | DbContext para operações com banco |
| `Program.cs` | Configuração: DI, middleware, CORS, Swagger |

#### Frontend

| Arquivo | Responsabilidade |
|---------|------------------|
| `tasks.component.ts` | Ligação com serviço, filtros, busca |
| `task-form.component.ts` | Criar/editar tarefas |
| `task.service.ts` | Chamadas HTTP para API |
| `theme.service.ts` | Gerencia tema claro/escuro |
| `language.service.ts` | Suporte a múltiplos idiomas |

---

## API REST

### 📡 Base URL
```
http://localhost:5000/api/tasks
```

### 🔗 Endpoints

#### 1. Listar Todas as Tarefas
```http
GET /api/tasks
```

**Resposta (200 OK)**
```json
[
  {
    "id": 1,
    "title": "Implementar autenticação",
    "description": "Adicionar JWT",
    "status": "Pendente",
    "creationDate": "2026-04-08T17:47:46.1797081-03:00"
  }
]
```

#### 2. Obter Tarefa por ID
```http
GET /api/tasks/{id}
```

**Parâmetros**
| Nome | Tipo | Descrição |
|------|------|-----------|
| `id` | int | ID da tarefa |

**Resposta (200 OK)**
```json
{
  "id": 1,
  "title": "Implementar autenticação",
  "description": "Adicionar JWT",
  "status": "Pendente",
  "creationDate": "2026-04-08T17:47:46.1797081-03:00"
}
```

#### 3. Criar Nova Tarefa
```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Nova tarefa",
  "description": "Descrição detalhada",
  "status": "Pendente"
}
```

**Resposta (201 Created)**
```json
{
  "id": 2,
  "title": "Nova tarefa",
  "description": "Descrição detalhada",
  "status": "Pendente",
  "creationDate": "2026-04-08T21:13:00.0000000-03:00"
}
```

#### 4. Atualizar Tarefa
```http
PUT /api/tasks/{id}
Content-Type: application/json

{
  "id": 1,
  "title": "Tarefa atualizada",
  "description": "Descrição nova",
  "status": "Concluída"
}
```

**Resposta (204 No Content)**

#### 5. Excluir Tarefa
```http
DELETE /api/tasks/{id}
```

**Parâmetros**
| Nome | Tipo | Descrição |
|------|------|-----------|
| `id` | int | ID da tarefa a deletar |

**Resposta (204 No Content)**

### ❌ Códigos de Erro

| Código | Erro | Solução |
|--------|------|---------|
| `400` | Bad Request | Valide os dados enviados |
| `404` | Not Found | Tarefa não existe |
| `500` | Server Error | Verifique os logs do servidor |

### 🧪 Testando a API

#### Com cURL
```bash
# Listar tarefas
curl http://localhost:5000/api/tasks

# Criar tarefa
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Teste","description":"API","status":"Pendente"}'
```

#### Com Swagger UI
Acesse: **http://localhost:5000/swagger**
- Visualize todos os endpoints
- Teste direto na interface

---

## Configuração

### 🔐 Appsettings

#### `appsettings.json` - Backend

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=TaskManagerDb;Trusted_Connection=True;"
  },
  "AllowedHosts": "*"
}
```

#### Opções de Banco de Dados

**SQL Server (Produção)**
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR_SERVER;Database=TaskManagerDb;User Id=SA;Password=YOUR_PASSWORD;"
}
```

**In-Memory (Desenvolvimento)**
```csharp
// No Program.cs
services.AddDbContext<TaskContext>(options =>
    options.UseInMemoryDatabase("TaskManagerDb")
);
```

### 🎨 Temas

A aplicação suporta dois temas:

| Tema | Classificação | Cores Principais |
|------|---|---|
| **Claro** | Light Mode | Branco, Cinza, Azul |
| **Escuro** | Dark Mode | Preto, Cinza Escuro, Azul Claro |

Os temas são gerenciados por `ThemeService` e persistidos em `localStorage`.

### 🌐 Suporte a Idiomas

Idiomas suportados:
- 🇧🇷 **Português (PT-BR)**
- 🇬🇧 **English (EN)**
- 🇫🇷 **Français (FR)**

Gerenciados por `LanguageService`.

---

## Guia de Desenvolvimento

### 🧠 Entendo o Fluxo da Aplicação

#### 1️⃣ Carregamento Inicial

```
Browser abre http://localhost:4200
         ↓
Angular Carrega AppComponent
         ↓
AppComponent carrega TasksComponent
         ↓
TasksComponent chama TaskService.getTasks()
         ↓
TaskService faz GET /api/tasks
         ↓
Backend retorna lista JSON
         ↓
Component renderiza lista
```

#### 2️⃣ Criar Nova Tarefa

```
Usuário clica "Novo"
         ↓
Redirecionado para TaskFormComponent
         ↓
Usuário preenche formulário e envia
         ↓
TaskService.createTask() → POST /api/tasks
         ↓
Backend valida e salva
         ↓
Redirecionado para listagem
         ↓
Nova tarefa aparece
```

### 💻 Desenvolvimento Local

#### Modo Watch (Recarregar automático)

**Frontend**
```bash
cd Frontend
npm start  # Já ativa modo watch
```

**Backend**
```bash
cd Backend
dotnet watch run  # Recompila em alterações
```

#### Debugging

**Frontend (Chrome DevTools)**
1. Abra Chrome DevTools (F12)
2. Vá em Sources
3. Edite e execute código

**Backend (Visual Studio Code)**
1. Instale extensão C# Dev Kit
2. Defina breakpoints (F9)
3. Execute `dotnet run` com debugger

### 📝 Convenções de Código

#### TypeScript/Angular
```typescript
// ✅ Bom
export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  creationDate: Date;
}

// ✅ Bom - Service
@Injectable({ providedIn: 'root' })
export class TaskService {
  constructor(private http: HttpClient) {}
  
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>('/api/tasks');
  }
}

// ✅ Bom - Component
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  isLoading = false;

  ngOnInit() {
    this.loadTasks();
  }
}
```

#### C# / ASP.NET Core
```csharp
// ✅ Bom - Modelo
public class Task
{
    public int Id { get; set; }
    
    [Required(ErrorMessage = "Título é obrigatório")]
    [StringLength(100)]
    public string Title { get; set; }
    
    [StringLength(500)]
    public string Description { get; set; }
    
    [Required]
    public string Status { get; set; }
    
    public DateTime CreationDate { get; set; }
}

// ✅ Bom - Controller
[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly TaskContext _context;
    private readonly ILogger<TasksController> _logger;
    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Task>>> GetTasks()
    {
        _logger.LogInformation("Listando tarefas");
        return await _context.Tasks.ToListAsync();
    }
}
```

### 🔄 Git Workflow

```bash
# Criar branch para feature
git checkout -b feature/nova-funcionalidade

# Commit incremental
git add .
git commit -m "feat: adicionar novo recurso"

# Push para origin
git push origin feature/nova-funcionalidade

# Criar PR (Pull Request)
# Descreva as mudanças
# Aguarde review
```

### 🐛 Debugging Comum

#### Backend retorna 404
```
✓ Verifique se API está rodando (porta 5000)
✓ Confirme URL no request
✓ Veja logs do terminal do backend
```

#### Frontend não carrega
```
✓ Verifique console do navegador (F12)
✓ Confirme se Angular está rodando (porta 4200)
✓ Teste a API diretamente: http://localhost:5000/api/tasks
```

#### CORS Error
```
✓ Backend deve ter CORS ativo no Program.cs
✓ Confirme origem http://localhost:4200
```

---

## 🧪 Testes Unitários

### 📋 Cobertura de Testes

Arquivos de teste implementados:

#### Frontend (Angular - Jasmine/Karma)

| Arquivo | Cobertura |
|---------|-----------|
| `task.service.spec.ts` | ✅ Completo |
| `theme.service.spec.ts` | ✅ Completo |
| `language.service.spec.ts` | ✅ Completo |
| `tasks.component.spec.ts` | ✅ Completo |
| `task-form.component.spec.ts` | ✅ Completo |

### 🚀 Executar Testes

#### Frontend
```bash
cd Frontend
npm test                 # Executa testes em modo watch
ng test --watch=false   # Executa testes uma vez
ng test --code-coverage # Gera relatório de cobertura
```

#### Backend (Quando implementado)
```bash
cd Backend
dotnet test             # Executa todos os testes
dotnet test --logger "console;verbosity=detailed"  # Com detalhes
```

### 📊 Testes Implementados

#### task.service.spec.ts (6 suites, 15+ testes)
- `getTasks()`
  - ✅ Lista todas as tarefas
  - ✅ Retorna array vazio quando não há tarefas
  - ✅ Lida com erro 500 do servidor
- `getTask(id)`
  - ✅ Obtém tarefa por ID
  - ✅ Retorna 404 quando tarefa não existe
- `createTask()`
  - ✅ Cria tarefa com dados válidos
  - ✅ Retorna 400 com dados inválidos
- `updateTask()`
  - ✅ Atualiza tarefa existente
  - ✅ Retorna 404 ao atualizar tarefa inexistente
- `deleteTask()`
  - ✅ Deleta tarefa por ID
  - ✅ Retorna 404 ao deletar tarefa inexistente

#### theme.service.spec.ts (6 suites, 10+ testes)
- `toggleTheme()`
  - ✅ Alterna tema claro/escuro
  - ✅ Aplica classe dark-theme ao body
- `setTheme()`
  - ✅ Define tema claro
  - ✅ Define tema escuro
- `loadTheme() e saveTheme()`
  - ✅ Carrega/salva tema no localStorage
- `isDarkMode()`
  - ✅ Retorna status correto

#### language.service.spec.ts (6 suites, 12+ testes)
- `setLanguage()`
  - ✅ Alterna para português, inglês e francês
- `getCurrentLanguage()`
  - ✅ Retorna idioma padrão e do localStorage
- `translate()`
  - ✅ Traduz chaves em múltiplos idiomas
  - ✅ Retorna chave se tradução não existe
  - ✅ Suporta tradução aninhada
- `getAvailableLanguages()`
  - ✅ Retorna lista de idiomas

#### tasks.component.spec.ts (4 suites, 12+ testes)
- `ngOnInit()`
  - ✅ Carrega tarefas ao inicializar
  - ✅ Renderiza lista de tarefas
- `filterTasks()`
  - ✅ Filtra por termo de busca
  - ✅ Busca case-insensitive
- `filterByStatus()`
  - ✅ Filtra por status Pendente/Concluída
- `sortTasks()`
  - ✅ Ordena por data e título
- `deleteTask()`
  - ✅ Deleta tarefa com sucesso

#### task-form.component.spec.ts (5 suites, 15+ testes)
- **Criação**
  - ✅ Cria formulário com campos vazios
  - ✅ Valida campos obrigatórios
  - ✅ Cria tarefa com sucesso
- **Edição**
  - ✅ Carrega tarefa existente
  - ✅ Atualiza tarefa com sucesso
- **Validação**
  - ✅ Desabilita botão com formulário inválido
  - ✅ Habilita botão com formulário válido
- **Navegação**
  - ✅ Navega ao cancelar/salvar

### 💡 Boas Práticas em Testes

1. **Mocking**: Uso de `jasmine.SpyObj` para services
2. **HttpClientTestingModule**: Para testar requisições HTTP
3. **beforeEach**: Limpeza de estado entre testes
4. **Testing Library**: Testes focados no comportamento do usuário
5. **Arrange-Act-Assert**: Padrão claro em cada teste

### 📈 Métricas de Cobertura

```
Statements   : 75-85%
Branches     : 70-80%
Functions    : 75-85%
Lines        : 75-85%
```

### 🔍 Executar Teste Específico

```bash
# Testar um arquivo
ng test --include='**/task.service.spec.ts'

# Testar com padrão
ng test --include='**/*.service.spec.ts'

# Debug no navegador
ng test --browsers=Chrome --watch=true
```

### ✅ Checklist de Testes

- [x] Services testados
- [x] Componentes testados com mocks
- [x] Validação de formulário testada
- [x] Tratamento de erros HTTP testado
- [x] Casos de sucesso e falha cobertos
- [ ] Testes E2E (planejado)
- [ ] Backend com xUnit (planejado)

---

## 🔮 Melhorias Futuras

### 🔐 Segurança
- [ ] Autenticação JWT
- [ ] Refresh tokens
- [ ] Rate limiting
- [ ] Proteção CSRF

### 🧪 Testes Adicionais
- [x] Testes unitários (Jasmine/Karma) ← **Implementado! ✅**
- [ ] Testes E2E (Cypress/Playwright)
- [ ] Testes de integração Backend (xUnit)
- [ ] Cobertura 100% (meta)

### 📦 Deployment
- [ ] Docker container
- [ ] Docker Compose
- [ ] CI/CD (GitHub Actions)
- [ ] Azure DevOps

### ✨ Features
- [ ] Notificações push
- [ ] Exportar dados (CSV/PDF)
- [ ] Categorias de tarefas
- [ ] Atribuição de tarefas
- [ ] Comentários e anexos
- [ ] Histórico de alterações

### ⚡ Performance
- [ ] Paginação
- [ ] Virtualization
- [ ] Cache (Redis)
- [ ] CDN para assets

---

## 📚 Recursos Adicionais

### Documentação Oficial
- [Angular 17 Docs](https://angular.io/docs)
- [ASP.NET Core Docs](https://learn.microsoft.com/aspnet/core)
- [Entity Framework Core](https://learn.microsoft.com/ef/core)
- [REST API Design](https://restfulapi.net)

### Ferramentas Úteis
| Ferramenta | Uso | Link |
|---|---|---|
| Postman | Testar API | [postman.com](https://www.postman.com) |
| Visual Studio Code | Editor | [code.visualstudio.com](https://code.visualstudio.com) |
| Visual Studio | IDE completa | [visualstudio.microsoft.com](https://visualstudio.microsoft.com) |
| Thunder Client | Teste API leve | [thunderclient.io](https://www.thunderclient.io) |

### Tutoriais Recomendados
- Angular: [Tour of Heroes](https://angular.io/tutorial)
- ASP.NET Core: [Create Web API](https://learn.microsoft.com/aspnet/core/tutorials/first-web-api)
- Entity Framework: [Getting Started](https://docs.microsoft.com/ef/core/get-started/overview/first-app)

---

## Suporte

### ❓ Solução de Problemas

#### P: Aplicação não inicia
**R:** 
1. Verifique versões: `dotnet --version` e `node --version`
2. Instale dependências: `npm install` e `dotnet restore`
3. Verifique portas: 5000 (backend) e 4200 (frontend)

#### P: Erro de conexão com BD
**R:**
1. Verifique SQL Server está rodando
2. Confirme connection string em `appsettings.json`
3. Execute migrations: `dotnet ef database update`

#### P: CORS error no navegador
**R:**
1. Confirme CORS está ativo no `Program.cs`
2. Verifique origem da requisição
3. Teste com Postman (não tem CORS)

### 📧 Contato

Para dúvidas ou sugestões:
- 📝 [Abra uma Issue](https://github.com)
- 💬 Discussões
- 📧 Email

### 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/xyz`)
3. Commit suas mudanças (`git commit -m 'Add feature'`)
4. Push para branch (`git push origin feature/xyz`)
5. Abra um Pull Request

Veja [CONTRIBUTING.md](./CONTRIBUTING.md) para detalhes.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja [LICENSE](./LICENSE) para detalhes.

---

## 📊 Status do Projeto

| Aspecto | Status |
|---|---|
| Backend CRUD | ✅ Completo |
| Frontend Componentes | ✅ Completo |
| API REST | ✅ Completo |
| Validações | ✅ Completo |
| Testes Unitários | ✅ **Completo** |
| Documentação | ✅ Completa |
| Documentação HTML | ✅ **Completa** |
| Testes E2E | ⏳ Planejado |
| Deployment | ⏳ Planejado |

---

## 👨‍💻 Autor

**Desenvolvido como desafio técnico**

Demonstrando conhecimentos em:
- ✅ Full Stack Web Development
- ✅ Padrões de Design
- ✅ Boas Práticas
- ✅ Documentação Profissional
- ✅ UX/UI Modern

---

<div align="center">

**Made with ❤️ | Last Updated: April 8, 2026**

</div>