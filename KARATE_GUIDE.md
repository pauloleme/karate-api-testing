# Guia Completo do Karate Framework

## 📚 Índice
1. [O que é Karate?](#o-que-é-karate)
2. [Instalação e Configuração](#instalação-e-configuração)
3. [Estrutura Básica](#estrutura-básica)
4. [Sintaxe Gherkin](#sintaxe-gherkin)
5. [Requisições HTTP](#requisições-http)
6. [Assertions e Validações](#assertions-e-validações)
7. [Variáveis e Data-Driven Testing](#variáveis-e-data-driven-testing)
8. [Hooks e Configuração](#hooks-e-configuração)
9. [Tipos de Testes](#tipos-de-testes)
10. [Executando Testes](#executando-testes)

---

## 🎯 O que é Karate?

**Karate** é um framework de automação de testes para APIs REST escrito em Java. Ele permite escrever testes complexos usando uma linguagem simples baseada em Gherkin (BDD).

### Principais Características:
- ✅ Sintaxe simples e legível
- ✅ Testes de API sem Java complexo
- ✅ Suporte a BDD (Behavior-Driven Development)
- ✅ Assertions poderosas
- ✅ Data-driven testing
- ✅ Integração com CI/CD
- ✅ Relatórios visuais

---

## 🔧 Instalação e Configuração

### Dependencies (pom.xml)
```xml
<dependencies>
    <dependency>
        <groupId>io.karatelabs</groupId>
        <artifactId>karate-junit5</artifactId>
        <version>1.5.0</version>
        <scope>test</scope>
    </dependency>
</dependencies>
```

### Arquivo karate-config.js
Localizado em `src/test/java/karate-config.js`:

```javascript
function fn() {
    var config = {
        baseUrl: 'https://jsonplaceholder.typicode.com',
        env: 'dev'
    };
    return config;
}
```

---

## 📁 Estrutura Básica

```
src/test/java/
├── karate-config.js          # Configuração global
├── logback-test.xml          # Configuração de logs
└── examples/
    └── users/
        ├── users.feature     # Arquivo de teste
        └── UsersRunner.java  # Classe runner
```

### Arquivo .feature (Gherkin)
```gherkin
Feature: Descrição do recurso ou funcionalidade

  Background:
    # Executado antes de cada cenário
    * url 'https://api.example.com'
    * header Content-Type application/json

  Scenario: Descrição do cenário
    Given url 'https://api.example.com/users'
    When method get
    Then status 200
```

### Classe Runner (Java)
```java
import com.intuit.karate.junit5.Karate;

class UsersRunner {
    
    @Karate.Test
    Karate testUsers() {
        return Karate.run("users").relativeTo(getClass());
    }    
}
```

---

## 🔤 Sintaxe Gherkin

Karate utiliza **Gherkin**, a linguagem BDD. Principais palavras-chave:

| Palavra | Descrição | Exemplo |
|---------|-----------|---------|
| `Feature:` | Define o arquivo/feature | `Feature: Users API` |
| `Scenario:` | Define um caso de teste | `Scenario: Get all users` |
| `Given` | Pré-condição/setup | `Given url 'http://api.com'` |
| `When` | Ação principal | `When method get` |
| `Then` | Verificação/assertion | `Then status 200` |
| `And` | Adiciona mais steps | `And response.id == 1` |
| `But` | Negação | `But status != 404` |
| `*` | Qualquer passo | `* def user = { name: 'John' }` |

---

## 📡 Requisições HTTP

### GET Request
```gherkin
Scenario: Buscar todos os usuários
  Given url 'https://jsonplaceholder.typicode.com/users'
  When method get
  Then status 200
  And response[0].id == 1
```

### POST Request
```gherkin
Scenario: Criar um novo usuário
  Given url 'https://jsonplaceholder.typicode.com/users'
  And request { name: 'João', email: 'joao@test.com' }
  When method post
  Then status 201
  And response.id != null
```

### PUT Request
```gherkin
Scenario: Atualizar usuário
  Given url 'https://jsonplaceholder.typicode.com/users/1'
  And request { name: 'João Silva' }
  When method put
  Then status 200
  And response.name == 'João Silva'
```

### DELETE Request
```gherkin
Scenario: Deletar usuário
  Given url 'https://jsonplaceholder.typicode.com/users/1'
  When method delete
  Then status 200
```

### PATCH Request
```gherkin
Scenario: Parcialmente atualizar usuário
  Given url 'https://jsonplaceholder.typicode.com/users/1'
  And request { name: 'Novo Nome' }
  When method patch
  Then status 200
```

### Headers
```gherkin
Scenario: Com headers customizados
  Given url 'https://api.example.com/users'
  And header Authorization 'Bearer token123'
  And header Content-Type 'application/json'
  When method get
  Then status 200
```

### Query Parameters
```gherkin
Scenario: Com query parameters
  Given url 'https://jsonplaceholder.typicode.com/users'
  And param page 1
  And param limit 10
  When method get
  Then status 200
```

---

## ✅ Assertions e Validações

### Status Code
```gherkin
Then status 200
Then status 201
Then status 400
Then status 404
```

### Response Body
```gherkin
# Verificar valor exato
Then response.id == 1

# Verificar se contém
Then response.name contains 'João'

# Verificar tipo
Then response.email == '#string'
Then response.age == '#number'
Then response.active == '#boolean'

# Verificar null
Then response.deleted == null
Then response.name != null

# Arrays
Then response[0].id == 1
Then response.length == 10

# Objetos
Then response.address.city == 'São Paulo'
```

### Match (Correspondência de Padrão)
```gherkin
# Match exato
And match response == { id: 1, name: 'João' }

# Match parcial (ignora campos extras)
And match response contains { id: 1, name: 'João' }

# Match com array
And match response == 
  """
  {
    id: '#number',
    name: '#string',
    email: '#string'
  }
  """
```

### Validações Avançadas
```gherkin
# Comparações
Then response.price > 100
Then response.quantity <= 5
Then response.status != 'inactive'

# Multiple assertions
Then response.status == 200
And response.body.id != null
And response.body.name == 'Test'
```

---

## 📊 Variáveis e Data-Driven Testing

### Definindo Variáveis
```gherkin
Scenario: Com variáveis
  * def userId = 1
  * def user = { name: 'João', email: 'joao@test.com' }
  * def users = [ { id: 1 }, { id: 2 }, { id: 3 } ]
  
  Given url 'https://jsonplaceholder.typicode.com/users'
  And path userId
  When method get
  Then status 200
```

### Extraindo Dados da Response
```gherkin
Scenario: Extrair e usar dados
  Given url 'https://jsonplaceholder.typicode.com/users'
  When method get
  Then status 200
  
  * def firstUser = response[0]
  * def userId = firstUser.id
  
  Given path userId
  When method get
  Then status 200
  And response.id == userId
```

### Data-Driven Testing com Cenário Outline
```gherkin
Scenario Outline: Testar múltiplos usuários
  Given url 'https://jsonplaceholder.typicode.com/users/<id>'
  When method get
  Then status 200
  And response.id == <id>
  
  Examples:
    | id |
    | 1  |
    | 2  |
    | 3  |
    | 5  |
```

### Data-Driven com Arquivo CSV
```gherkin
Scenario Outline: Testar com CSV
  Given url 'https://jsonplaceholder.typicode.com/users'
  And request { name: '<name>', email: '<email>' }
  When method post
  Then status 201
  
  Examples: data
    | name   | email           |
    | João   | joao@test.com   |
    | Maria  | maria@test.com  |
    | Pedro  | pedro@test.com  |
```

### Loops e Condicionais
```gherkin
Scenario: Loops
  * def usuarios = [ { id: 1 }, { id: 2 }, { id: 3 } ]
  
  * foreach usuarios as user
    Given url 'https://jsonplaceholder.typicode.com/users'
    And path user.id
    When method get
    Then status 200
```

### Funções em JavaScript
```gherkin
Scenario: Usar funções
  * def formatName = function(name) { return name.toUpperCase() }
  * def result = formatName('joão')
  
  # result == 'JOÃO'
```

---

## 🔌 Hooks e Configuração

### karate-config.js
```javascript
function fn() {
    var config = {
        // Base URL para todos os testes
        baseUrl: 'https://jsonplaceholder.typicode.com',
        
        // Variáveis globais
        userId: 1,
        timeout: 5000,
        
        // Headers padrão
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Karate-Test'
        }
    };
    
    return config;
}
```

### Before/After Hooks
```gherkin
Feature: Users

  Background:
    # Executado antes de CADA cenário
    * url baseUrl
    
  Scenario: Cenário 1
    Given path 'users'
    When method get
    Then status 200
    
  Scenario: Cenário 2
    Given path 'users/1'
    When method get
    Then status 200
```

---

## 🧪 Tipos de Testes

### 1. Teste de API REST Simples
```gherkin
Scenario: GET simples
  Given url 'https://jsonplaceholder.typicode.com/posts/1'
  When method get
  Then status 200
  And response.id == 1
  And response.title != null
```

### 2. Teste com Request Body
```gherkin
Scenario: POST com body
  Given url 'https://jsonplaceholder.typicode.com/posts'
  And request
    """
    {
      title: 'Novo Post',
      body: 'Conteúdo do post',
      userId: 1
    }
    """
  When method post
  Then status 201
  And response.id != null
```

### 3. Teste de Autenticação
```gherkin
Scenario: Com token Bearer
  Given url 'https://api.example.com/protected'
  And header Authorization 'Bearer eyJhbGc...'
  When method get
  Then status 200
```

### 4. Teste de Erro
```gherkin
Scenario: Validar erro 404
  Given url 'https://jsonplaceholder.typicode.com/users/99999'
  When method get
  Then status 404
```

### 5. Teste com Validação de Schema
```gherkin
Scenario: Validar estrutura de resposta
  Given url 'https://jsonplaceholder.typicode.com/users/1'
  When method get
  Then status 200
  And match response ==
    """
    {
      id: '#number',
      name: '#string',
      email: '#string',
      phone: '#string',
      website: '#string',
      company: '#object',
      address: {
        street: '#string',
        city: '#string',
        zipcode: '#string'
      }
    }
    """
```

### 6. Teste de Performance
```gherkin
Scenario: Verificar tempo de resposta
  Given url 'https://jsonplaceholder.typicode.com/users'
  When method get
  Then status 200
  And response.length > 0
  # Karate calcula automaticamente o tempo de resposta
```

### 7. Teste com Setup e Cleanup
```gherkin
Scenario: Criar e deletar usuário
  # Setup - criar
  Given url 'https://jsonplaceholder.typicode.com/users'
  And request { name: 'Test User' }
  When method post
  Then status 201
  
  * def createdId = response.id
  
  # Teste - verificar
  Given path createdId
  When method get
  Then status 200
  
  # Cleanup - deletar
  Given path createdId
  When method delete
  Then status 200
```

### 8. Teste com Múltiplas Asserções
```gherkin
Scenario: Múltiplas validações
  Given url 'https://jsonplaceholder.typicode.com/users/1'
  When method get
  Then status 200
  And response.id == 1
  And response.name != null
  And response.name != ''
  And response.email contains '@'
  And response.phone != null
  And response.website != null
  And response.company != null
  And response.address != null
```

---

## 🚀 Executando Testes

### Via Maven
```bash
# Rodar todos os testes
mvn test

# Rodar classe específica
mvn test -Dtest=UsersRunner

# Rodar teste específico
mvn test -Dtest=UsersRunner#testUsers
```

### Via IDE (IntelliJ/Eclipse)
1. Clique com botão direito no arquivo `.feature` ou classe `*Runner.java`
2. Selecione "Run" ou "Run as JUnit Test"

### Gerar Relatório
```bash
mvn test -Dkarate.options="--tags @smoke"
```

### Relatórios HTML
Os relatórios são gerados automaticamente em:
```
target/karate-reports/
```

---

## 📝 Exemplo Completo

Arquivo: `src/test/java/examples/posts/posts.feature`

```gherkin
Feature: Posts API

  Background:
    * url 'https://jsonplaceholder.typicode.com'
    * header Content-Type 'application/json'

  Scenario: Listar todos os posts
    Given path 'posts'
    When method get
    Then status 200
    And response.length > 0

  Scenario: Buscar post específico
    Given path 'posts/1'
    When method get
    Then status 200
    And match response ==
      """
      {
        userId: '#number',
        id: 1,
        title: '#string',
        body: '#string'
      }
      """

  Scenario: Criar novo post
    Given path 'posts'
    And request
      """
      {
        title: 'Meu Post',
        body: 'Este é o conteúdo do post',
        userId: 1
      }
      """
    When method post
    Then status 201
    And response.id != null
    
    * def newPostId = response.id

  Scenario Outline: Teste de múltiplos posts
    Given path 'posts/<id>'
    When method get
    Then status 200
    And response.id == <id>
    
    Examples:
      | id |
      | 1  |
      | 2  |
      | 3  |
```

---

## 🎓 Boas Práticas

### ✅ Faça
- Use nomes descritivos para cenários
- Separe testes por feature/recurso
- Use Background para configuração comum
- Valide estrutura com match, não apenas valores
- Use data-driven testing para múltiplos casos

### ❌ Não Faça
- Testes que dependem de ordem de execução
- Escrever código Java complexo (use JavaScript)
- Testes com hardcoding de dados sensíveis
- Ignorar validações de response
- Testes que dependem de banco de dados

---

## 🔗 Recursos Úteis

- [Documentação Oficial](https://karatelabs.github.io/karate/)
- [GitHub Karate](https://github.com/karatelabs/karate)
- [Community Forum](https://github.com/karatelabs/karate/discussions)
- [Examples](https://github.com/karatelabs/karate/tree/master/karate-demo)

---

**Autor:** Seu Time de QA  
**Versão:** 1.0  
**Data:** Abril 2026
