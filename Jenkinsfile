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

        stage('4. Security Scan') {
            parallel {
                stage('SCA - npm audit') {
                    steps {
                        // Gera relatório JSON sem quebrar a pipeline caso encontre alertas
                        sh 'npm audit --json > reports/npm-audit.json || true'
                        sh 'npm audit --audit-level=high || true'
                    }
                }
                stage('Trivy - FS & Secrets Scan') {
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

        stage('5. Relatório') {
            steps {
                archiveArtifacts artifacts: 'reports/*', fingerprint: true
            }
        }
    }

    post {
        always {
            echo 'Execução concluída. Verifique a aba "Build Artifacts" para os relatórios de segurança.'
        }
    }
}