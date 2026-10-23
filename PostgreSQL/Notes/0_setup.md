# Setup for fedora linux

## Download postgreSQL
- visit it's official website and download according to your OS and install it.
    ```bash
    # Install the repository RPM:
    sudo dnf install -y https://download.postgresql.org/pub/repos/yum/reporpms/F-44-x86_64/pgdg-fedora-repo-latest.noarch.rpm

    # Install PostgreSQL:
    sudo dnf install -y postgresql18-server

    # Optionally initialize the database and enable automatic start:
    sudo /usr/pgsql-18/bin/postgresql-18-setup initdb
    sudo systemctl enable postgresql-18
    sudo systemctl start postgresql-18
    ```

- `Change superuser default password`
    ```bash
    sudo -i -u postgres psql # -i for login, -u for indicating user and postgres is the default user, psql is the sql shell

    ALTER USER postgres PASSWORD 'new_password';
    \q # exit sql shell
    ```
## pgAdmin 4
- Download from flathub or software application.

- `CREATE NEW SERVER CONNECTION`
    - Open pgAdmin
    
    - Right click on servers &rarr; Register &rarr; Server...
    
    - A new window called Register - server will open.

        - In general tab, give the name of the connection or server. 

        - In connection tab,leave other to default and change following:
            ```bash
            # Host name/address: localhost or 127.0.0.1 or remote address

            # password: useruser/postgres password which you changed earlier.
            ```

        - Click on 'save'

## END