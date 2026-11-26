# Start the application

Start MySQL, the Java API, and Angular in this order. Keep the backend and frontend
terminals open while using the app.

## 1. Start MySQL

Make sure the Windows MySQL service is running. In PowerShell, check it with:

```powershell
Get-Service MySQL80
```

If it is stopped, open PowerShell as Administrator and run:

```powershell
Start-Service MySQL80
```

The project expects MySQL at `localhost:3306`. The backend creates the `AuthDb`
database automatically if the MySQL account has permission.

## 2. Start the Java backend

Open a PowerShell terminal and run the following. Enter your MySQL password at the
prompt; it will not be displayed or saved in the project:

```powershell
Set-Location 'D:\javaBEwithAngular\backend'
$env:DB_USERNAME = 'gvinay123'
$securePassword = Read-Host 'MySQL password' -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
try {
    $env:DB_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
    .\mvnw.cmd spring-boot:run
} finally {
    Remove-Item Env:DB_PASSWORD -ErrorAction SilentlyContinue
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
}
```

Wait for Spring Boot to finish starting. The API runs at `http://localhost:8080`.
Check its health at `http://localhost:8080/api/health`.

## 3. Start the Angular frontend

Open a **second** PowerShell terminal and run:

```powershell
Set-Location 'D:\javaBEwithAngular\frontend'
npm start -- --host 127.0.0.1
```

Open `http://localhost:4200` in your browser. Leave both terminals running.

## Stop the application

Press `Ctrl+C` in each terminal. MySQL can remain running as a Windows service.

## Common issues

- **MySQL service not found:** Install MySQL Server or check the service name in
  `Get-Service *mysql*`.
- **Access denied:** Confirm the username and password, then retry the backend steps.
- **Database creation denied:** Create `AuthDb` in MySQL with
  `CREATE DATABASE IF NOT EXISTS AuthDb CHARACTER SET utf8mb4;` and ensure the
  configured account has privileges on it.
- **Port already in use:** Stop the other process using port `8080` or `4200`, then
  restart the corresponding app.
