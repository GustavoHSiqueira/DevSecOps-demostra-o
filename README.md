# PI DevSecOps Demo

Projeto simples em Node.js/Express estruturado para demonstrar uma pipeline CI/CD com verificações automatizadas de segurança no Jenkins.

## Como esta implementação incorpora a cultura DevSecOps

A segurança foi integrada desde as primeiras etapas do ciclo de desenvolvimento (*Shift-Left Security*), evitando que vulnerabilidades cheguem à produção:

1. **Checkout**: código versionado no Git garantindo rastreabilidade e controle de mudanças.
2. **Build**: preparação padronizada do ambiente e instalação reproduzível de dependências.
3. **Testes**: validação automatizada do funcionamento da API antes da análise de segurança.
4. **Security Scan (duas verificações automatizadas)**:
   - **SCA (`npm audit`)**: identifica vulnerabilidades conhecidas nas dependências do projeto.
   - **Trivy (`trivy fs`)**: realiza varredura no sistema de arquivos em busca de vulnerabilidades e segredos expostos (chaves, tokens, senhas).
5. **Relatório**: todos os resultados são salvos em `reports/` e arquivados como artefatos no Jenkins, permitindo acompanhamento contínuo e auditoria pela equipe.

## Executar localmente

```bash
npm install
npm test
npm start