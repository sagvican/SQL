# Triggers
- A block of SQL code that automatically gets executed before or after an inset, update or delete statement.

## Syntax
```sql
-- Trigger Basic Syntax
CREATE TRIGGER trigger_name
{BEFORE | AFTER} {INSERT | UPDATE | DELETE}
ON table_name
FOR EACH ROW
BEGIN
    -- Your SQL logic here
END;
/*
Components Broken Down
- CREATE TRIGGER trigger_name: Declares and assigns a unique name to the trigger.

- BEFORE | AFTER: Specifies whether the logic runs prior to or after the data change. Use BEFORE for data validation; use AFTER for logging or cascading changes to other tables.

- INSERT | UPDATE | DELETE: The core operation that activates (fires) the trigger.

- ON table_name: The target table being monitored.

- FOR EACH ROW: Dictates that the trigger body runs once for every single row modified by the query.

- OLD and NEW Keywords: Used inside the trigger body to reference data states. OLD.column_name references values before the change, and NEW.column_name references values after the change.
*/
```

## Example
```sql
CREATE TRIGGER validate_product_price
BEFORE INSERT ON products
FOR EACH ROW
BEGIN
    IF NEW.price < 0 THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Error: Product price cannot be negative.';
    END IF;
END;
```

## View
```sql
-- Views triggers
SHOW TRIGGERS 
SHOW TRIGGERS 'user%' -- shows triggers associated with user table
```

## Drop
```sql
-- Dropping triggers
DROP TRIGGER IF EXISTS validate_product_price;
```

