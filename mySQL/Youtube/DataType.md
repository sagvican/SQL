> # Datatypes

| Data Type | Description | Size | Common Usage |
|-----------|-------------|------|--------------|
| `INT` | Stores whole numbers | 4 bytes | IDs, age, quantity |
| `SMALLINT` | Stores small whole numbers | 2 bytes | Small counters, ratings |
| `BIGINT` | Stores very large whole numbers | 8 bytes | Large IDs, financial records |
| `TINYINT` | Stores very small whole numbers | 1 byte (MySQL/SQL Server) | Status flags, small values |
| `DECIMAL(p,s)` / `NUMERIC(p,s)` | Stores exact decimal numbers | Varies (depends on precision) | Currency, financial calculations |
| `FLOAT` | Stores approximate decimal numbers | 4 bytes | Scientific calculations |
| `DOUBLE` | Stores high-precision floating-point numbers | 8 bytes | Engineering, scientific data |
| `CHAR(n)` | Fixed-length character string | *n* bytes | Country codes, gender codes |
| `VARCHAR(n)` | Variable-length character string | Up to *n* characters | Names, addresses, emails |
| `TEXT` | Stores large amounts of text | Up to GBs (DBMS dependent) | Articles, comments, descriptions |
| `DATE` | Stores a date | 3-4 bytes | Birth dates, joining dates |
| `TIME` | Stores time | 3-5 bytes | Office hours, event times |
| `DATETIME` | Stores both date and time | 8 bytes | Login timestamps, transactions |
| `TIMESTAMP` | Stores date and time with automatic updates (DBMS dependent) | 4–8 bytes | Record creation/modification time |
| `YEAR` | Stores a year | 1 byte (MySQL) | Manufacturing year, graduation year |
| `BOOLEAN` / `BOOL` | Stores `TRUE` or `FALSE` | 1 byte (typically) | Active/inactive status |
| `BINARY(n)` | Fixed-length binary data | *n* bytes | Binary codes |
| `VARBINARY(n)` | Variable-length binary data | Up to *n* bytes | Encrypted data |
| `BLOB` | Stores binary large objects | Up to GBs (DBMS dependent) | Images, videos, files |
| `JSON` | Stores JSON-formatted data | Variable | API responses, configuration data |
| `XML` | Stores XML documents | Variable | XML-based data exchange |


## Signed and unsiged


## End
