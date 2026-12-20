# PI DevSecOps Demo — Pipeline CI/CD com Segurança Automatizada

[![CI/CD](https://img.shields.io/badge/CI%2FCD-Jenkins-D24939?logo=jenkins&logoColor=white)](https://www.jenkins.io/)
[![Runtime](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Container](https://img.shields.io/badge/Docker-Jenkins%20LTS-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Security](https://img.shields.io/badge/Security-npm%20audit%20%7C%20Trivy-1904DA?logo=aquasecurity&logoColor=white)](https://trivy.dev/)

Projeto em **Node.js + Express** desenvolvido para demonstrar, na prática, a integração de verificações automatizadas de segurança em uma pipeline de **Integração e Entrega Contínua (CI/CD)** utilizando **Jenkins (via Docker)** e **Git**.

---

## Como esta implementação incorpora a cultura DevSecOps

Em vez de tratar a segurança apenas como uma etapa final ou manual antes do deploy, este projeto aplica o conceito de **Shift-Left Security** — trazendo a segurança para o início do ciclo de desenvolvimento:

* **Automação desde o commit:** toda alteração versionada no Git pode ser testada e auditada automaticamente.
* **Defesa em camadas (duas verificações automatizadas):**
  * **SCA (`npm audit`):** analisa a árvore de dependências (`package-lock.json`) em busca de vulnerabilidades conhecidas (CVEs).
  * **Trivy (`trivy fs`):** realiza varredura no sistema de arquivos do projeto em busca de vulnerabilidades de dependências e segredos expostos (chaves de API, tokens, senhas).
* **Rastreabilidade e visibilidade:** todos os resultados são exportados em relatórios estruturados e arquivados como artefatos no Jenkins, permitindo auditoria contínua pela equipe.

---

## Arquitetura da Pipeline (`Jenkinsfile`)

A pipeline executa exatamente **5 etapas** automatizadas e em paralelo na fase de segurança:

| Etapa | Atividade | Ferramenta / Comando | Objetivo |
| :--- | :--- | :--- | :--- |
| **1. Checkout** | Obter código-fonte do repositório Git | `checkout scm` | Integrar o Jenkins ao projeto e garantir rastreabilidade do commit |
| **2. Build** | Instalar dependências e preparar ambiente | `npm install` + `mkdir -p reports` | Validar se a aplicação pode ser preparada corretamente |
| **3. Testes** | Executar testes automatizados | `npm test` (`node --test`) | Identificar falhas funcionais no endpoint `GET /health` |
| **4. Security Scan** | Executar duas verificações em paralelo | `npm audit` e `trivy fs` | Identificar vulnerabilidades e segredos expostos |
| **5. Relatório** | Arquivar resultados da execução | `archiveArtifacts` | Disponibilizar os relatórios para acompanhamento da equipe |

---

## Estrutura do Projeto

```text
.
├── app.js                 # API Express (com header x-powered-by desabilitado)
├── test/
│   └── app.test.js        # Teste automatizado nativo (node:test)
├── package.json           # Dependências e scripts
├── package-lock.json      # Versões exatas travadas para auditoria reproduzível
├── Jenkinsfile            # Pipeline declarativa (5 etapas)
├── .gitignore             # Ignora node_modules/ e reports/
└── README.md              # Documentação do projeto