pipeline {
    agent any

    options {
        timestamps()
    }

    stages {
        stage('1. Checkout') {
            steps {
                checkout scm
            }
        }

        stage('2. Build') {
            steps {
                sh 'npm install'
                sh 'mkdir -p reports'
            }
        }

        stage('3. Testes') {
            steps {
                sh 'npm test | tee reports/test-report.txt'
            }
        }

        stage('4. Security Scan (SAST & SCA)') {
            parallel {
                stage('SAST - Semgrep') {
                    steps {
                        sh '''
                          if command -v semgrep >/dev/null 2>&1; then
                            semgrep --config auto --exclude node_modules --exclude reports --json -o reports/semgrep-report.json . || true
                            semgrep --config auto --exclude node_modules --exclude reports . || true
                          else
                            echo "Semgrep nao instalado no agente Jenkins" > reports/semgrep-report.json
                          fi
                        '''
                    }
                }
                stage('SCA - npm audit') {
                    steps {
                        sh 'npm audit --json > reports/npm-audit.json || true'
                        sh 'npm audit --audit-level=high || true'
                    }
                }
                stage('SCA & Secrets - Trivy') {
                    steps {
                        sh '''
                          if command -v trivy >/dev/null 2>&1; then
                            trivy fs --scanners vuln,secret --severity MEDIUM,HIGH,CRITICAL --format json -o reports/trivy-report.json . || true
                            trivy fs --scanners vuln,secret --severity MEDIUM,HIGH,CRITICAL . || true
                          else
                            echo "Trivy nao instalado no agente Jenkins" > reports/trivy-report.json
                          fi
                        '''
                    }
                }
            }
        }

        stage('5. DAST (Aplicação em Execução)') {
            steps {
                sh '''
                  # Sobe a aplicacao em background
                  PORT=3000 node app.js > reports/app-runtime.log 2>&1 &
                  APP_PID=$!
                  sleep 3

                  echo "=== DAST: Verificacao de Headers de Seguranca ===" > reports/dast-report.txt
                  curl -sI http://127.0.0.1:3000/health | tee -a reports/dast-report.txt
                  echo "" >> reports/dast-report.txt
                  echo "=== DAST: Teste de rota inexistente (404) ===" >> reports/dast-report.txt
                  curl -s -o /dev/null -w "HTTP Status /rota-inexistente: %{http_code}\n" http://127.0.0.1:3000/rota-inexistente | tee -a reports/dast-report.txt

                  # Se o OWASP ZAP CLI estiver instalado no container, executa scan dinamico
                  if command -v zap-cli >/dev/null 2>&1; then
                    zap-cli quick-scan http://127.0.0.1:3000 >> reports/dast-report.txt || true
                  else
                    echo "Nota: DAST executado via probe HTTP/headers (instale zap-cli ou use container zaproxy/zap-stable para scan completo)." >> reports/dast-report.txt
                  fi

                  # Encerra o servidor
                  kill $APP_PID || true
                '''
            }
        }

        stage('6. Relatório') {
            steps {
                archiveArtifacts artifacts: 'reports/*', fingerprint: true
            }
        }
    }

    post {
        always {
            echo 'Execução concluída. Verifique a aba "Build Artifacts" para os relatórios de SAST, SCA e DAST.'
        }
    }
}
