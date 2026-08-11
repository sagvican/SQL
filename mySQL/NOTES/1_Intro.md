> # Database
- A database is a collection of data.

- Software or system used for managing database is DBMS. Example MySQL, SQL Server, Oracle etc

> ## GUI
- DBeaver CE
- MySQL Workbench


> ## Setup of MySQL Server

[LInk: Setup for fedora](https://docs.fedoraproject.org/en-US/quick-docs/installing-mysql-mariadb/#_using_the_database)

```bash
# Fedora
sudo dnf install mysql-server
```
```bash
# Enable
sudo systemctl enable --now mysqld
```

```bash
# Connect
mysql -u root -p # If password is set
mysql -u root # If password is not set
```

```bash
# Removing
sudo dnf remove mysql-server
```

### Setting password

```bash
sudo -u root
```

```bash
# Indide mysql>
ALTER USER 'root'@'localhost' IDENTIFIED BY 'YourStrongPassword';
FLUSH PRIVILEGES; # Reload privileges
EXIT;
```

_Use AI for guidance_

## END

> _Mine user is `root` and password is `ar@mysql`_