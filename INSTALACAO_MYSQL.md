# 🔧 Guia de Instalação - MySQL

## ⚠️ IMPORTANTE: MySQL não está instalado!

Para que o projeto funcione, você precisa instalar o **MySQL Server**.

## 📥 Opção 1: MySQL Community Server (Recomendado)

### 1. Baixe o instalador:
- Acesse: https://dev.mysql.com/downloads/mysql/
- Clique na versão mais recente (ex: MySQL 8.0)
- Escolha: **Windows (x86, 64-bit) - MSI Installer**
- Clique em **Download**

### 2. Execute o instalador
- Abra o arquivo `.msi` baixado
- Clique em **Next** até chegar em "MySQL Server Configuration"
- TCP/Port: deixe **3306** (padrão)
- Use credenciais: **root** sem senha (deixe em branco)

### 3. Finalize a instalação
- O MySQL será instalado como serviço automático

### 4. Inicie o MySQL
Abra PowerShell como **ADMINISTRADOR** e execute:

```powershell
net start MySQL80
```

Se não funcionar, tente:
```powershell
net start MySQL
```

---

## 📥 Opção 2: MySQL via Chocolatey

Se você tem **Chocolatey** instalado:

```powershell
choco install mysql -y
```

Depois inicie com:
```powershell
net start MySQL80
```

---

## 📥 Opção 3: XAMPP (Mais Fácil)

### 1. Baixe XAMPP:
- Acesse: https://www.apachefriends.org/download.html
- Escolha **Windows** (installer)

### 2. Instale e inicie
- Execute o instalador
- Na tela inicial do XAMPP, clique em **Start** do MySQL

### 3. Abra phpMyAdmin (opcional)
- Admin > MySQL > phpMyAdmin
- URL: `http://localhost/phpmyadmin`

---

## ✅ Verificar se MySQL está funcionando

Abra PowerShell e execute:

```powershell
mysql -u root
```

Se conectar com sucesso (sem pedir senha), você verá:

```
Welcome to the MySQL monitor.
```

Digite `exit` para sair.

---

## 🚀 Após instalar MySQL

Retorne à pasta do projeto e execute:

```bash
cd backend
npm start
```

Você deve ver:
```
🚀 Servidor rodando em http://localhost:3001
✓ Banco de dados web_03tb criado/verificado!
✓ Tabela de produtos criada/verificada com sucesso!
```

---

## ❓ Ainda não funcionou?

**Verificar se MySQL está rodando:**

1. Abra **Services** (services.msc)
2. Procure por **MySQL80** ou **MySQL**
3. Se status for **Parado**, clique com botão direito > **Start**

---

Se continuar com problemas, me avise que ajudo a configurar!
