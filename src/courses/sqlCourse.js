const sqlCourse = {
  id: "sql",
  title: "SQL for Data Analysis",
  subtitle: "Learn to talk to databases — used by every company on Earth",
  level: "Beginner",
  color: "#0078d4",
  modules: [
    {
      id: 1,
      title: "What is SQL & Databases?",
      description: "Understand what a database is and why SQL is the most important skill for anyone working with data.",
      content: [
        {
          type: "concept",
          title: "🏪 Think of a Database Like a Supermarket",
          text: "Imagine a supermarket. Every product has a shelf, every shelf has a section, and every section is part of the store. A DATABASE works the same way — it stores data in organised TABLES (like shelves), and SQL is the language you use to find, read, and change that data.\n\nEvery company uses databases — Zomato stores your orders, Amazon stores products, your bank stores transactions. SQL is how they all talk to that data."
        },
        {
          type: "concept",
          title: "📋 What is a Table?",
          text: "A table is like an Excel sheet. It has rows and columns. Each ROW is one record (one customer, one order, one product). Each COLUMN is one piece of information about that record.\n\nExample — a 'customers' table:\n• Row 1: Priya, Mumbai, priya@email.com\n• Row 2: Raj, Delhi, raj@email.com\n• Row 3: Ananya, Bangalore, ananya@email.com"
        },
        {
          type: "code",
          label: "Your very first SQL query — try it!",
          language: "sql",
          code: `-- This gets ALL data from the customers table
-- The * means "give me everything"
SELECT * FROM customers;

-- This gets only the name and city columns
SELECT name, city FROM customers;`
        },
        {
          type: "tip",
          title: "💡 SQL is NOT case sensitive",
          text: "SELECT and select and Select all work exactly the same. But writing keywords in CAPS (SELECT, FROM, WHERE) is the professional standard because it makes queries easier to read."
        },
        {
          type: "realworld",
          title: "🌍 Real World: Zomato uses SQL like this",
          text: "When you open Zomato and search for restaurants near you, behind the scenes SQL runs something like: SELECT * FROM restaurants WHERE city = 'Mumbai'. That's it — that simple query powers what you see on screen."
        }
      ],
      quiz: [
        { q: "What does SQL stand for?", opts: ["Simple Query List", "Structured Query Language", "System Query Logic", "Standard Question Language"], ans: 1, exp: "SQL = Structured Query Language. It's the standard language for all databases." },
        { q: "What is a TABLE in a database?", opts: ["A piece of furniture", "Organised data in rows and columns", "A type of chart", "A programming language"], ans: 1, exp: "A table stores data in rows (records) and columns (fields) — exactly like a spreadsheet." },
        { q: "What does SELECT * FROM customers do?", opts: ["Deletes all customers", "Updates customer data", "Gets all columns from the customers table", "Creates a new table"], ans: 2, exp: "SELECT * means get all columns. FROM customers means from the customers table." }
      ],
      defaultCode: `-- Welcome! Try changing 'customers' to any table name
-- Press RUN to see the output

SELECT * FROM customers;

-- Try this too:
SELECT name, city FROM customers;`
    },
    {
      id: 2,
      title: "Filtering Data with WHERE",
      description: "Learn to find exactly the rows you want — like searching for specific products on Amazon.",
      content: [
        {
          type: "concept",
          title: "🔍 WHERE = Your Search Filter",
          text: "WHERE is exactly like the filter on Amazon or Flipkart. When you filter by 'Electronics' or price 'Under ₹5000' — that's WHERE in SQL.\n\nWithout WHERE: you get ALL rows.\nWith WHERE: you get only the rows that match your condition."
        },
        {
          type: "code",
          label: "WHERE with different conditions",
          language: "sql",
          code: `-- Find customers from Mumbai only
SELECT * FROM customers
WHERE city = 'Mumbai';

-- Find orders above ₹1000
SELECT * FROM orders
WHERE amount > 1000;

-- Find products between ₹500 and ₹2000
SELECT * FROM products
WHERE price BETWEEN 500 AND 2000;

-- Find names starting with 'A' (like Amazon search)
SELECT * FROM customers
WHERE name LIKE 'A%';

-- Find multiple cities at once
SELECT * FROM customers
WHERE city IN ('Mumbai', 'Delhi', 'Bangalore');`
        },
        {
          type: "concept",
          title: "🔗 Combining Conditions: AND / OR",
          text: "AND = both conditions must be true (more strict)\nOR = either condition can be true (less strict)\n\nReal example: Find premium customers in Mumbai who spent over ₹5000"
        },
        {
          type: "code",
          label: "AND and OR examples",
          language: "sql",
          code: `-- AND: Customer must be from Mumbai AND spent > 5000
SELECT name, city, total_spent
FROM customers
WHERE city = 'Mumbai' AND total_spent > 5000;

-- OR: Customer from Mumbai OR Delhi
SELECT name, city
FROM customers
WHERE city = 'Mumbai' OR city = 'Delhi';

-- NOT: Everyone EXCEPT cancelled orders
SELECT * FROM orders
WHERE status != 'cancelled';`
        },
        {
          type: "tip",
          title: "💡 % is a wildcard in LIKE",
          text: "LIKE 'A%' = starts with A (Apple, Amazon, Ananya)\nLIKE '%kumar' = ends with kumar (Rajkumar, Aakumar)\nLIKE '%food%' = contains 'food' anywhere (fast food, food court)"
        },
        {
          type: "realworld",
          title: "🌍 Real World: Instagram Friend Suggestions",
          text: "When Instagram shows you 'People you may know', it runs something like: SELECT users FROM users WHERE city = your_city AND interests OVERLAP your_interests AND NOT already_following. WHERE filters make this work."
        }
      ],
      quiz: [
        { q: "Which operator finds rows matching ONE of several values?", opts: ["AND", "BETWEEN", "IN", "LIKE"], ans: 2, exp: "IN ('Mumbai','Delhi') matches rows where city is Mumbai OR Delhi." },
        { q: "What does LIKE 'S%' find?", opts: ["Names ending in S", "Names containing S", "Names starting with S", "Names with exactly one character"], ans: 2, exp: "% means 'anything after this'. So S% means starts with S." },
        { q: "You want orders above ₹1000 AND from Mumbai. Which is correct?", opts: ["WHERE amount > 1000 OR city = 'Mumbai'", "WHERE amount > 1000 AND city = 'Mumbai'", "WHERE amount > 1000, city = 'Mumbai'", "WHERE amount > 1000 PLUS city = 'Mumbai'"], ans: 1, exp: "AND requires BOTH conditions to be true at the same time." }
      ],
      defaultCode: `-- Try filtering! Change the conditions below

SELECT * FROM orders
WHERE amount > 1000;

-- Now try with AND:
SELECT * FROM orders
WHERE amount > 1000 AND status = 'delivered';`
    },
    {
      id: 3,
      title: "Sorting & Limiting Results",
      description: "Control the order and number of results — like a Top 10 leaderboard.",
      content: [
        {
          type: "concept",
          title: "📊 ORDER BY — Sort Your Results",
          text: "ORDER BY sorts your results. Think of it like sorting products on Flipkart by 'Price: Low to High' or 'Rating: High to Low'.\n\nASC = ascending (smallest first: 1, 2, 3...)\nDESC = descending (largest first: 100, 50, 10...)"
        },
        {
          type: "code",
          label: "Sorting examples",
          language: "sql",
          code: `-- Most expensive products first
SELECT name, price FROM products
ORDER BY price DESC;

-- Alphabetical order (A to Z)
SELECT name, city FROM customers
ORDER BY name ASC;

-- Latest orders first (newest date first)
SELECT * FROM orders
ORDER BY order_date DESC;

-- Sort by two columns: city A-Z, then salary high to low
SELECT name, city, salary FROM employees
ORDER BY city ASC, salary DESC;`
        },
        {
          type: "concept",
          title: "🔢 LIMIT — Get Only Top N Results",
          text: "LIMIT controls how many rows you get back. This is how you make a 'Top 10' list — like the top 10 selling products on Amazon this week."
        },
        {
          type: "code",
          label: "LIMIT examples — making Top 10 lists",
          language: "sql",
          code: `-- Top 5 most expensive products
SELECT name, price FROM products
ORDER BY price DESC
LIMIT 5;

-- Top 10 customers by spending
SELECT name, total_spent FROM customers
ORDER BY total_spent DESC
LIMIT 10;

-- Most recent 3 orders
SELECT * FROM orders
ORDER BY order_date DESC
LIMIT 3;`
        },
        {
          type: "realworld",
          title: "🌍 Real World: YouTube Trending Page",
          text: "YouTube's trending page is basically: SELECT title, views, channel FROM videos ORDER BY views DESC LIMIT 50. That's how the top 50 trending videos are shown — sorted by views, limited to 50 results."
        }
      ],
      quiz: [
        { q: "How do you get the 5 cheapest products?", opts: ["ORDER BY price ASC LIMIT 5", "ORDER BY price DESC LIMIT 5", "LIMIT 5 ORDER BY price", "TOP 5 price ASC"], ans: 0, exp: "ASC = low to high (cheapest first). LIMIT 5 gets only the first 5." },
        { q: "What does DESC mean in ORDER BY?", opts: ["Delete", "Descending (highest first)", "Describe the column", "Default Sort"], ans: 1, exp: "DESC = descending order. Highest or latest values come first." },
        { q: "You want only 10 results. What do you add?", opts: ["TOP 10", "MAX 10", "LIMIT 10", "ROWS 10"], ans: 2, exp: "LIMIT 10 restricts the output to only 10 rows." }
      ],
      defaultCode: `-- Try making a Top 5 list!
SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 5;

-- Change DESC to ASC to flip the order`
    },
    {
      id: 4,
      title: "Aggregate Functions — COUNT, SUM, AVG",
      description: "Calculate totals, averages, and counts — the bread and butter of data analysis.",
      content: [
        {
          type: "concept",
          title: "🧮 What Are Aggregate Functions?",
          text: "Aggregate functions take many rows and return ONE number. Think of them as the calculator for your data.\n\nCOUNT(*) — how many rows? (like counting items in a cart)\nSUM(column) — add everything up (like total bill)\nAVG(column) — average value (like average rating)\nMAX(column) — highest value (like most expensive item)\nMIN(column) — lowest value (like cheapest item)"
        },
        {
          type: "code",
          label: "Aggregate functions in action",
          language: "sql",
          code: `-- How many customers do we have?
SELECT COUNT(*) AS total_customers FROM customers;

-- What is our total revenue this month?
SELECT SUM(amount) AS total_revenue FROM orders;

-- What is the average order value?
SELECT AVG(amount) AS avg_order FROM orders;

-- What's the most expensive product?
SELECT MAX(price) AS highest_price FROM products;

-- What's the cheapest product?
SELECT MIN(price) AS lowest_price FROM products;

-- All stats together — like a business dashboard!
SELECT
  COUNT(*) AS total_orders,
  SUM(amount) AS total_revenue,
  AVG(amount) AS avg_order_value,
  MAX(amount) AS biggest_order,
  MIN(amount) AS smallest_order
FROM orders;`
        },
        {
          type: "tip",
          title: "💡 AS gives your result a name",
          text: "Without AS, your column header shows as 'COUNT(*)' which is ugly. With AS total_customers it shows as 'total_customers'. Always use AS to make results readable."
        },
        {
          type: "realworld",
          title: "🌍 Real World: Your Bank Statement Summary",
          text: "When your bank app shows 'Total spent this month: ₹24,500' and 'Average transaction: ₹1,250' — those are SQL aggregate functions: SELECT SUM(amount), AVG(amount) FROM transactions WHERE month = 'January'."
        }
      ],
      quiz: [
        { q: "Which function counts the total number of rows?", opts: ["SUM(*)", "COUNT(*)", "TOTAL(*)", "NUMBER(*)"], ans: 1, exp: "COUNT(*) counts all rows regardless of NULL values." },
        { q: "You want the total sales amount. Which function?", opts: ["COUNT(sales)", "MAX(sales)", "SUM(sales)", "AVG(sales)"], ans: 2, exp: "SUM adds up all values in a column." },
        { q: "What does AVG(price) return?", opts: ["The highest price", "The total of all prices", "The middle price in the list", "The mathematical average of all prices"], ans: 3, exp: "AVG adds all values and divides by the count — the arithmetic mean." }
      ],
      defaultCode: `-- Calculate business stats from orders table

SELECT
  COUNT(*) AS total_orders,
  SUM(amount) AS total_revenue,
  ROUND(AVG(amount), 2) AS avg_order
FROM orders;`
    },
    {
      id: 5,
      title: "GROUP BY — Analyse by Category",
      description: "Break your data into groups and calculate stats for each — like sales by city or revenue by product.",
      content: [
        {
          type: "concept",
          title: "🗂️ GROUP BY — The Most Powerful Tool in SQL",
          text: "GROUP BY splits your data into groups and runs aggregate functions on each group separately.\n\nImagine you have 1000 orders from 5 cities. GROUP BY city creates 5 groups (one per city) and calculates SUM, COUNT, AVG etc. for EACH city separately.\n\nThis is exactly how Excel Pivot Tables work — but in code."
        },
        {
          type: "code",
          label: "GROUP BY examples — like Pivot Tables",
          language: "sql",
          code: `-- Total sales per city
SELECT city, SUM(amount) AS total_sales
FROM orders
GROUP BY city
ORDER BY total_sales DESC;

-- Number of orders per customer
SELECT customer_name, COUNT(*) AS order_count
FROM orders
GROUP BY customer_name;

-- Average product price per category
SELECT category, AVG(price) AS avg_price, COUNT(*) AS products
FROM products
GROUP BY category;

-- Best performing month
SELECT MONTH(order_date) AS month,
       SUM(amount) AS monthly_revenue
FROM orders
GROUP BY MONTH(order_date)
ORDER BY monthly_revenue DESC;`
        },
        {
          type: "concept",
          title: "🚦 HAVING — Filter Groups (not rows)",
          text: "WHERE filters individual rows BEFORE grouping.\nHAVING filters groups AFTER grouping.\n\nMemory trick: WHERE = filter the ingredients before cooking. HAVING = taste the dish after cooking and remove groups you don't want."
        },
        {
          type: "code",
          label: "HAVING in action",
          language: "sql",
          code: `-- Only show cities with more than 100 orders
SELECT city, COUNT(*) AS order_count
FROM orders
GROUP BY city
HAVING COUNT(*) > 100;

-- Only categories with avg price above ₹500
SELECT category, AVG(price) AS avg_price
FROM products
GROUP BY category
HAVING AVG(price) > 500
ORDER BY avg_price DESC;`
        },
        {
          type: "realworld",
          title: "🌍 Real World: Sales Manager's Monthly Report",
          text: "Every month a sales manager wants 'Total sales per salesperson, but only show those who sold over ₹1 lakh'. That's exactly: SELECT salesperson, SUM(sale) FROM sales GROUP BY salesperson HAVING SUM(sale) > 100000."
        }
      ],
      quiz: [
        { q: "What does GROUP BY do?", opts: ["Sorts results", "Splits data into groups and applies aggregates to each", "Filters rows", "Joins tables"], ans: 1, exp: "GROUP BY groups rows with the same value and calculates aggregates per group." },
        { q: "You want cities with more than 50 customers. What do you use?", opts: ["WHERE COUNT(*) > 50", "HAVING COUNT(*) > 50", "LIMIT 50", "ORDER BY COUNT(*) > 50"], ans: 1, exp: "HAVING filters groups after GROUP BY. WHERE cannot be used with aggregate functions." },
        { q: "What is the difference between WHERE and HAVING?", opts: ["No difference", "WHERE is faster", "WHERE filters rows before grouping, HAVING filters groups after grouping", "HAVING is older"], ans: 2, exp: "WHERE runs before GROUP BY. HAVING runs after GROUP BY on the grouped results." }
      ],
      defaultCode: `-- Find total revenue per city
SELECT city,
       COUNT(*) AS orders,
       SUM(amount) AS total_revenue
FROM orders
GROUP BY city
ORDER BY total_revenue DESC;`
    },
    {
      id: 6,
      title: "JOINs — Combining Tables",
      description: "Connect data from multiple tables — the most important SQL skill for real-world work.",
      content: [
        {
          type: "concept",
          title: "🔗 Why Do We Need JOINs?",
          text: "Real databases store data across MULTIPLE tables to avoid repetition. For example:\n\n• customers table: customer ID, name, city, phone\n• orders table: order ID, customer ID, amount, date\n• products table: product ID, name, price, category\n\nThe 'customer ID' in orders links to the 'ID' in customers. A JOIN combines them back together. It's like linking two Excel sheets using VLOOKUP, but much more powerful."
        },
        {
          type: "code",
          label: "INNER JOIN — Get matching rows from both tables",
          language: "sql",
          code: `-- Get customer names along with their orders
-- Without JOIN you only see customer_id numbers
-- With JOIN you see actual names!

SELECT
  customers.name,
  customers.city,
  orders.amount,
  orders.order_date
FROM customers
INNER JOIN orders ON customers.id = orders.customer_id;

-- Using shorter aliases (c and o) — same result, less typing
SELECT c.name, c.city, o.amount, o.order_date
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id
WHERE o.amount > 1000
ORDER BY o.order_date DESC;`
        },
        {
          type: "concept",
          title: "⬅️ LEFT JOIN — Keep ALL rows from left table",
          text: "INNER JOIN: only shows rows with matches in BOTH tables.\nLEFT JOIN: shows ALL rows from the left table, even if there's no match on the right.\n\nExample: LEFT JOIN customers with orders. A customer with ZERO orders will still appear — with NULL in the order columns. This is how you find 'customers who never ordered'."
        },
        {
          type: "code",
          label: "LEFT JOIN examples",
          language: "sql",
          code: `-- Show ALL customers, including those with no orders
SELECT c.name, c.city, o.amount
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id;

-- Find customers who have NEVER placed an order
SELECT c.name, c.city
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;

-- Join 3 tables: customer name + order + product name
SELECT c.name, p.product_name, o.amount, o.order_date
FROM orders o
INNER JOIN customers c ON o.customer_id = c.id
INNER JOIN products p ON o.product_id = p.id;`
        },
        {
          type: "realworld",
          title: "🌍 Real World: Amazon Order History",
          text: "When you open Amazon and see 'Your Orders' with product names, prices, and delivery status — that's a JOIN. Orders table (what you bought) joined to Products table (product name and image) joined to Delivery table (status). One screen = 3 tables joined."
        }
      ],
      quiz: [
        { q: "What does INNER JOIN return?", opts: ["All rows from left table", "All rows from right table", "Only rows that match in BOTH tables", "All rows from both tables"], ans: 2, exp: "INNER JOIN returns only rows that have matching values in both tables." },
        { q: "You want all customers even if they have no orders. Which JOIN?", opts: ["INNER JOIN", "RIGHT JOIN", "LEFT JOIN", "FULL JOIN"], ans: 2, exp: "LEFT JOIN returns ALL rows from the left (customers) table regardless of matches." },
        { q: "What is ON used for in a JOIN?", opts: ["Filtering results", "Specifying which columns to connect the two tables", "Sorting results", "Counting rows"], ans: 1, exp: "ON specifies the relationship — which column in table A matches which column in table B." }
      ],
      defaultCode: `-- Join customers and orders to see names with amounts

SELECT c.name, c.city, o.amount, o.order_date
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id
ORDER BY o.amount DESC
LIMIT 10;`
    },
    {
      id: 7,
      title: "Subqueries — Queries Inside Queries",
      description: "Use the result of one query inside another — like nested calculations.",
      content: [
        {
          type: "concept",
          title: "🪆 A Query Inside a Query",
          text: "A subquery is a SELECT statement inside another SELECT statement. Think of it like a nested calculation in Excel — you can put a formula inside another formula.\n\nWhy? Because sometimes you need to first calculate something, and then use that result in another calculation.\n\nExample: 'Find all employees who earn MORE than the company average salary.' You first need to FIND the average, then compare each salary to it."
        },
        {
          type: "code",
          label: "Subquery examples",
          language: "sql",
          code: `-- Find employees earning above average salary
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
-- The inner query (SELECT AVG...) runs first, returns one number
-- Then outer query compares each salary to that number

-- Find the most expensive product in each category
SELECT name, price, category
FROM products
WHERE price = (
  SELECT MAX(price) FROM products p2
  WHERE p2.category = products.category
);

-- Find customers who ordered in last 30 days
SELECT name, email
FROM customers
WHERE id IN (
  SELECT customer_id FROM orders
  WHERE order_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
);`
        },
        {
          type: "concept",
          title: "📝 CTEs — Cleaner Way to Write Subqueries",
          text: "A CTE (Common Table Expression) uses WITH to give a name to a subquery. It makes complex queries much easier to read — like naming a formula in Excel before using it."
        },
        {
          type: "code",
          label: "CTE examples",
          language: "sql",
          code: `-- Using WITH to name a subquery (much more readable!)
WITH high_spenders AS (
  SELECT customer_id, SUM(amount) AS total_spent
  FROM orders
  GROUP BY customer_id
  HAVING SUM(amount) > 10000
)
SELECT c.name, c.email, hs.total_spent
FROM customers c
INNER JOIN high_spenders hs ON c.id = hs.customer_id
ORDER BY hs.total_spent DESC;`
        },
        {
          type: "realworld",
          title: "🌍 Real World: Flipkart 'Customers who bought this also bought'",
          text: "That recommendation engine uses subqueries: First find product IDs bought by customers who bought the same item you're viewing, then find the most common other products among those customers. Subquery inside subquery."
        }
      ],
      quiz: [
        { q: "Where does the inner subquery run first or the outer query?", opts: ["Outer runs first", "Both run at same time", "Inner (subquery) runs first", "Depends on the computer"], ans: 2, exp: "The inner subquery always runs first. Its result is then used by the outer query." },
        { q: "What does CTE stand for?", opts: ["Common Table Expression", "Calculated Table Entry", "Combined Total Expression", "Conditional Table Evaluation"], ans: 0, exp: "CTE = Common Table Expression. Defined using WITH, it names a subquery for reuse." },
        { q: "When would you use a subquery?", opts: ["When you want to sort results", "When you need to use the result of one query inside another", "When you want to delete data", "When you need just one column"], ans: 1, exp: "Subqueries let you use the output of one SELECT as input to another SELECT." }
      ],
      defaultCode: `-- Find customers who spent more than average
WITH avg_spend AS (
  SELECT AVG(total_spent) AS avg FROM customers
)
SELECT name, total_spent
FROM customers, avg_spend
WHERE total_spent > avg_spend.avg
ORDER BY total_spent DESC;`
    },
    {
      id: 8,
      title: "Window Functions — Advanced Analytics",
      description: "Calculate running totals, rankings, and moving averages without losing individual rows.",
      content: [
        {
          type: "concept",
          title: "🪟 Window Functions — Like GROUP BY But Smarter",
          text: "GROUP BY collapses many rows into one. Window functions calculate across rows BUT keep all rows visible.\n\nReal example: You have 100 employee records. GROUP BY department gives 5 rows (one per department). A window function RANK() gives you 100 rows, but adds a rank number to each employee within their department.\n\nROW_NUMBER() — 1, 2, 3, 4... unique numbers\nRANK() — same rank for ties (1, 1, 3 — skips 2)\nDENSE_RANK() — same rank for ties but no gaps (1, 1, 2)"
        },
        {
          type: "code",
          label: "Ranking with Window Functions",
          language: "sql",
          code: `-- Rank employees by salary within each department
SELECT
  name,
  department,
  salary,
  RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank,
  ROW_NUMBER() OVER (ORDER BY salary DESC) AS overall_rank
FROM employees;

-- PARTITION BY = like GROUP BY but without collapsing rows
-- ORDER BY inside OVER() = sort order for the window calculation`
        },
        {
          type: "code",
          label: "Running totals and moving averages",
          language: "sql",
          code: `-- Running total of sales (cumulative sum)
SELECT
  order_date,
  amount,
  SUM(amount) OVER (ORDER BY order_date) AS running_total
FROM orders;
-- Each row shows: today's amount + all previous amounts

-- Month over month growth
SELECT
  month,
  revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_month_revenue,
  revenue - LAG(revenue) OVER (ORDER BY month) AS growth
FROM monthly_sales;
-- LAG gets the PREVIOUS row's value`
        },
        {
          type: "realworld",
          title: "🌍 Real World: IPL Cricket Rankings",
          text: "The IPL points table is a window function. Each match result is one row, but RANK() OVER (ORDER BY points DESC, NRR DESC) gives the current ranking to each team. Every update to the match results automatically recalculates all ranks."
        }
      ],
      quiz: [
        { q: "What's the difference between GROUP BY and window functions?", opts: ["No difference", "GROUP BY collapses rows into groups, window functions keep all rows", "Window functions are slower", "GROUP BY is more advanced"], ans: 1, exp: "Window functions calculate across rows but display results for EVERY row, unlike GROUP BY." },
        { q: "What does LAG() do?", opts: ["Gets the next row's value", "Gets the previous row's value", "Gets the last row's value", "Counts lagging rows"], ans: 1, exp: "LAG() gets the value from the previous row in the window — perfect for month-over-month comparisons." },
        { q: "What does PARTITION BY do in a window function?", opts: ["Sorts the results", "Divides data into groups for the window calculation", "Limits the rows", "Filters the data"], ans: 1, exp: "PARTITION BY is like GROUP BY for window functions — it divides data into groups and applies the window function within each group." }
      ],
      defaultCode: `-- Rank products by price within each category
SELECT
  product_name,
  category,
  price,
  RANK() OVER (
    PARTITION BY category
    ORDER BY price DESC
  ) AS price_rank
FROM products;`
    },
    {
      id: 9,
      title: "Data Cleaning with SQL",
      description: "Handle missing data, duplicates, and messy formats — real data is always dirty.",
      content: [
        {
          type: "concept",
          title: "🧹 Why Data Cleaning?",
          text: "In real life, data is NEVER perfect. Customers enter wrong phone numbers, some fields are left empty, the same customer is entered twice with slightly different names. Before you can analyse data, you must CLEAN it.\n\nThe saying in data: 'Garbage in, garbage out' — bad data = wrong analysis = wrong business decisions."
        },
        {
          type: "code",
          label: "Finding and handling NULL values",
          language: "sql",
          code: `-- Find rows with missing email
SELECT * FROM customers WHERE email IS NULL;

-- Find rows where email IS filled in
SELECT * FROM customers WHERE email IS NOT NULL;

-- Replace NULL with a default value
SELECT
  name,
  COALESCE(phone, 'No phone provided') AS phone,
  COALESCE(email, 'No email') AS email
FROM customers;
-- COALESCE returns the first non-NULL value

-- Count how many rows have missing data
SELECT
  COUNT(*) AS total,
  COUNT(email) AS with_email,
  COUNT(*) - COUNT(email) AS missing_email
FROM customers;`
        },
        {
          type: "code",
          label: "Finding and removing duplicates",
          language: "sql",
          code: `-- Find duplicate emails
SELECT email, COUNT(*) AS count
FROM customers
GROUP BY email
HAVING COUNT(*) > 1;

-- Find duplicate rows (keep only unique ones)
SELECT DISTINCT name, email, city FROM customers;

-- Keep only the most recent duplicate (by ID)
DELETE FROM customers
WHERE id NOT IN (
  SELECT MAX(id)
  FROM customers
  GROUP BY email
);`
        },
        {
          type: "code",
          label: "Fixing messy text data",
          language: "sql",
          code: `-- Remove extra spaces from names
SELECT TRIM(name) AS clean_name FROM customers;

-- Convert to consistent case
SELECT UPPER(city) AS city FROM customers;  -- MUMBAI
SELECT LOWER(email) AS email FROM customers; -- priya@email.com

-- Extract part of a string (e.g., area code from phone)
SELECT SUBSTRING(phone, 1, 3) AS area_code FROM customers;

-- Replace incorrect values
SELECT REPLACE(phone, '-', '') AS clean_phone FROM customers;`
        },
        {
          type: "realworld",
          title: "🌍 Real World: Why Banks Reject Loan Applications",
          text: "When you apply for a loan, the bank runs SQL queries on your credit history. If your data has NULLs (missing income info) or duplicates (two accounts with same PAN), their system flags it and may reject you. Data cleaning literally affects your financial life."
        }
      ],
      quiz: [
        { q: "How do you find rows with missing (empty) values?", opts: ["WHERE column = NULL", "WHERE column IS NULL", "WHERE column = EMPTY", "WHERE column = ''"], ans: 1, exp: "NULL cannot be compared with =. You must use IS NULL to find missing values." },
        { q: "What does COALESCE do?", opts: ["Deletes NULL values", "Returns the first non-NULL value from a list", "Counts NULL values", "Creates NULL values"], ans: 1, exp: "COALESCE(a, b, c) returns the first value that is NOT NULL." },
        { q: "What does DISTINCT do?", opts: ["Sorts results", "Removes duplicate rows from results", "Counts unique values", "Filters NULL rows"], ans: 1, exp: "DISTINCT removes duplicate rows, showing only unique combinations." }
      ],
      defaultCode: `-- Find customers with missing phone numbers
SELECT name, email,
  COALESCE(phone, 'Missing') AS phone_status
FROM customers
WHERE phone IS NULL;`
    },
    {
      id: 10,
      title: "Real-World SQL Project",
      description: "Put it all together — analyse a complete sales dataset like a real data analyst.",
      content: [
        {
          type: "concept",
          title: "🚀 You Are Now an SQL Analyst!",
          text: "You've learned SELECT, WHERE, ORDER BY, GROUP BY, JOINs, Subqueries, Window Functions, and Data Cleaning. Now let's put it ALL together in a real business scenario.\n\nScenario: You are the data analyst at ShopEasy, an Indian e-commerce company. Your manager wants a complete sales analysis report. Let's build it."
        },
        {
          type: "code",
          label: "Complete Business Analysis — all skills together",
          language: "sql",
          code: `-- STEP 1: Overall business health
SELECT
  COUNT(*) AS total_orders,
  COUNT(DISTINCT customer_id) AS unique_customers,
  SUM(amount) AS total_revenue,
  ROUND(AVG(amount), 2) AS avg_order_value,
  MAX(amount) AS biggest_order
FROM orders
WHERE status != 'cancelled';

-- STEP 2: Top 10 cities by revenue
SELECT
  c.city,
  COUNT(o.id) AS orders,
  SUM(o.amount) AS revenue
FROM orders o
JOIN customers c ON o.customer_id = c.id
WHERE o.status = 'delivered'
GROUP BY c.city
ORDER BY revenue DESC
LIMIT 10;

-- STEP 3: Monthly revenue trend
SELECT
  DATE_FORMAT(order_date, '%Y-%m') AS month,
  COUNT(*) AS orders,
  SUM(amount) AS revenue,
  SUM(amount) - LAG(SUM(amount)) OVER (ORDER BY DATE_FORMAT(order_date,'%Y-%m')) AS mom_growth
FROM orders
GROUP BY DATE_FORMAT(order_date, '%Y-%m')
ORDER BY month;

-- STEP 4: Top customers (VIP list)
SELECT
  c.name,
  c.city,
  COUNT(o.id) AS orders,
  SUM(o.amount) AS lifetime_value,
  RANK() OVER (ORDER BY SUM(o.amount) DESC) AS vip_rank
FROM customers c
JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name, c.city
ORDER BY lifetime_value DESC
LIMIT 20;`
        },
        {
          type: "success",
          title: "🎉 SQL Course Complete!",
          text: "You can now:\n✅ Query any database with SELECT, WHERE, ORDER BY\n✅ Summarise data with GROUP BY and aggregate functions\n✅ Combine tables with JOINs\n✅ Write advanced queries with Subqueries and CTEs\n✅ Use Window Functions for rankings and running totals\n✅ Clean messy real-world data\n\nThese skills get you hired as a Data Analyst. Practice every day on real datasets and you'll be job-ready in 3 months!"
        }
      ],
      quiz: [
        { q: "What is the correct order of SQL clauses?", opts: ["WHERE, SELECT, FROM, GROUP BY", "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY", "FROM, WHERE, SELECT, ORDER BY", "SELECT, WHERE, FROM, GROUP BY"], ans: 1, exp: "The correct order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT." },
        { q: "To find monthly revenue trend with growth, you'd use:", opts: ["Only GROUP BY", "GROUP BY + LAG() window function", "Only WHERE", "Only JOINs"], ans: 1, exp: "GROUP BY month calculates monthly totals, LAG() compares each month to the previous one." },
        { q: "You're asked for 'top 10 customers by total spending who have placed at least 3 orders'. What do you need?", opts: ["Only SELECT and WHERE", "SELECT, JOIN, GROUP BY, HAVING, ORDER BY, LIMIT", "Only GROUP BY and ORDER BY", "Only subqueries"], ans: 1, exp: "You need JOIN (connect customers+orders), GROUP BY (per customer), HAVING (minimum 3 orders), ORDER BY (by spending), LIMIT 10." }
      ],
      defaultCode: `-- Write your own complete analysis!
-- Try: Top 5 customers with their total orders and revenue

SELECT
  c.name,
  COUNT(o.id) AS total_orders,
  SUM(o.amount) AS total_revenue
FROM customers c
JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name
HAVING COUNT(o.id) >= 2
ORDER BY total_revenue DESC
LIMIT 5;`
    }
  ]
};

export default sqlCourse;
