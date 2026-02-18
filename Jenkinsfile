pipeline {
    agent any

    environment {
        EC2_HOST = "ubuntu@13.203.200.13"
        APP_PATH = "/var/www/multibranch"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        // AUTO MERGE DEV → MAIN
        stage('Merge Dev to Main') {
            when {
                branch 'dev'
            }
            steps {
                sh '''
                git config user.email "ci@company.com"
                git config user.name "Jenkins-CI"

                git fetch origin
                git checkout main
                git merge origin/dev
                git push origin main
                '''
            }
        }

        // DEPLOY ONLY FROM MAIN
        stage('Deploy EC2') {
            when {
                branch 'main'
            }
            steps {
                sh """
                ssh $EC2_HOST '
                    cd $APP_PATH &&
                    git pull &&
                    npm install &&
                    pm2 restart app || pm2 start app.js --name app
                '
                """
            }
        }
    }
}
