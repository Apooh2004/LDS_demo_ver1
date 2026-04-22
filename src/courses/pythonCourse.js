const pythonCourse = {
  id: "python",
  title: "Python for Data Science",
  subtitle: "The world's most popular language for data — learn it from zero",
  level: "Beginner",
  color: "#3776ab",
  modules: [
    {
      id: 1,
      title: "What is Python & Why Learn It?",
      description: "Understand what Python is, why everyone uses it, and write your first program.",
      content: [
        { type: "concept", title: "🐍 Python in Simple Words", text: "Python is a programming language — a way to give instructions to a computer. It reads almost like English, which makes it the easiest language to learn.\n\nWhere is Python used?\n• Netflix — recommends movies you'll like\n• Instagram — detects offensive content automatically\n• ISRO — analyses satellite data\n• Your bank — detects fraudulent transactions\n• Hospitals — predicts patient health risks\n\nPython is free, open-source, and has millions of free libraries (pre-written code) that do complex tasks for you." },
        { type: "code", label: "Your very first Python program", language: "python", code: `# The # symbol makes a comment — Python ignores it
# Comments are notes for humans reading your code

# Print something on screen
print("Hello! I am learning Python!")

# Print your name
name = "Priya"
print("My name is", name)

# Simple math
print(10 + 5)   # Addition
print(100 - 30) # Subtraction
print(6 * 7)    # Multiplication
print(20 / 4)   # Division` },
        { type: "tip", title: "💡 Python doesn't use semicolons!", text: "Unlike other languages, Python ends lines with just a newline (Enter). No semicolons. No curly braces. Just clean, readable code. Indentation (spaces at the start) is how Python organises code blocks." },
        { type: "realworld", title: "🌍 Real World: WhatsApp spam detection", text: "WhatsApp uses Python ML models to detect spam messages. When you get flagged as spam, Python code analysed your message patterns — message frequency, content, links — and made that decision automatically." }
      ],
      quiz: [
        { q: "What does print() do in Python?", opts: ["Prints a document on paper", "Displays text or values on the screen", "Creates a variable", "Deletes data"], ans: 1, exp: "print() displays whatever is inside the brackets on the screen/console." },
        { q: "How do you write a comment in Python?", opts: ["// This is a comment", "/* comment */", "# This is a comment", "-- comment"], ans: 2, exp: "Python uses # for single-line comments. Everything after # on that line is ignored." },
        { q: "Which of these is valid Python?", opts: ["print{Hello}", "print[Hello]", 'print("Hello")', "PRINT(Hello)"], ans: 2, exp: 'print("Hello") — function name is lowercase, text in quotes inside parentheses.' }
      ],
      defaultCode: `# Change the name and run it!
name = "Your Name Here"
age = 25
city = "Mumbai"

print("Hello! My name is", name)
print("I am", age, "years old")
print("I live in", city)
print("I am learning Python for data science!")`
    },
    {
      id: 2,
      title: "Variables & Data Types",
      description: "Learn how Python stores different kinds of information — numbers, text, true/false.",
      content: [
        { type: "concept", title: "📦 Variables are Like Labelled Boxes", text: "A variable is a box with a label where you store information. You give the box a name (label) and put something inside it.\n\n• box labelled 'name' contains: 'Priya'\n• box labelled 'age' contains: 25\n• box labelled 'salary' contains: 75000.50\n\nPython automatically figures out what TYPE of data you stored." },
        { type: "code", label: "The 4 main data types", language: "python", code: `# 1. INTEGER (int) — whole numbers
age = 25
employees = 1000
year = 2024
print(type(age))  # <class 'int'>

# 2. FLOAT — decimal numbers
salary = 75000.50
pi = 3.14159
tax_rate = 0.18
print(type(salary))  # <class 'float'>

# 3. STRING (str) — text (always in quotes)
name = "Priya Sharma"
city = 'Mumbai'
message = "I love Python!"
print(type(name))  # <class 'str'>

# 4. BOOLEAN (bool) — True or False ONLY
is_employed = True
has_degree = False
print(type(is_employed))  # <class 'bool'>` },
        { type: "code", label: "Working with strings — text manipulation", language: "python", code: `name = "priya sharma"

print(name.upper())        # PRIYA SHARMA
print(name.title())        # Priya Sharma
print(len(name))           # 12 (counts characters)
print(name.replace("priya", "ananya"))  # ananya sharma

# f-strings — the modern way to mix text and variables
age = 28
city = "Mumbai"
print(f"My name is {name.title()}, I am {age} years old, from {city}")

# String slicing — getting part of a string
email = "priya@gmail.com"
print(email[0:5])   # priya (characters 0 to 4)
print(email[-3:])   # com (last 3 characters)` },
        { type: "realworld", title: "🌍 Real World: Aadhaar Card System", text: "The Aadhaar database stores: name (String), aadhaar_number (Integer), date_of_birth (String or Date), is_verified (Boolean), biometric_data (Complex type). Every record uses these same basic data types — just Python at massive scale." }
      ],
      quiz: [
        { q: "What type is: salary = 55000.75?", opts: ["int", "str", "float", "bool"], ans: 2, exp: "Any number with a decimal point is a float in Python." },
        { q: "What does len('Mumbai') return?", opts: ["6", "7", "Mumbai", "Error"], ans: 0, exp: "len() counts characters. 'Mumbai' has 6 characters: M-u-m-b-a-i." },
        { q: "Which stores True or False?", opts: ["Integer", "String", "Float", "Boolean"], ans: 3, exp: "Boolean data type stores only True or False. Used for yes/no conditions." }
      ],
      defaultCode: `# Experiment with variables and types

product_name = "iPhone 15"
price = 89999.00
in_stock = True
quantity = 50

# Print a product card using f-strings
print(f"Product: {product_name}")
print(f"Price: ₹{price:,.2f}")
print(f"Available: {in_stock}")
print(f"Stock left: {quantity} units")`
    },
    {
      id: 3,
      title: "Lists — Storing Multiple Items",
      description: "Store collections of data in lists — like a shopping cart or playlist.",
      content: [
        { type: "concept", title: "🛒 List = Shopping Cart", text: "A list stores MULTIPLE items in one variable. Think of it like a shopping cart — it can hold many products at once.\n\nLists are:\n• Ordered (items stay in the order you add them)\n• Changeable (you can add, remove, change items)\n• Can hold mixed types (numbers, text, booleans)\n• Use square brackets []" },
        { type: "code", label: "Creating and using lists", language: "python", code: `# Create a list
fruits = ["apple", "banana", "mango", "orange"]
scores = [85, 92, 78, 95, 88]
mixed = ["Priya", 25, True, 75000.0]

# Access items (IMPORTANT: counting starts at 0!)
print(fruits[0])   # apple (first item)
print(fruits[1])   # banana (second item)
print(fruits[-1])  # orange (LAST item)

# Get a slice (portion) of the list
print(fruits[1:3]) # ['banana', 'mango']

# How many items?
print(len(fruits))  # 4

# Add an item
fruits.append("grapes")
print(fruits)  # [..., 'grapes']

# Remove an item
fruits.remove("banana")

# Sort a list
scores.sort()           # [78, 85, 88, 92, 95]
scores.sort(reverse=True)  # [95, 92, 88, 85, 78]` },
        { type: "code", label: "Loops with lists — process every item", language: "python", code: `# Loop through every item in the list
products = ["Laptop", "Phone", "Tablet", "Watch"]

for product in products:
    print(f"Product: {product}")

# Loop with index number
for i, product in enumerate(products):
    print(f"{i+1}. {product}")

# List comprehension — create a new list in one line
prices = [999, 1499, 2999, 4999, 599]
expensive = [p for p in prices if p > 1000]
print(expensive)  # [1499, 2999, 4999]

discounted = [p * 0.9 for p in prices]  # 10% off everything
print(discounted)` },
        { type: "realworld", title: "🌍 Real World: Spotify Playlist", text: "Your Spotify playlist is literally a Python list: songs = ['Shape of You', 'Kesariya', 'Levitating']. Operations like shuffle, add song, remove song are all list operations — append(), remove(), random.shuffle() — running behind Spotify's app." }
      ],
      quiz: [
        { q: "What is fruits[0] for: fruits = ['apple','mango','banana']?", opts: ["mango", "banana", "apple", "1"], ans: 2, exp: "Lists are zero-indexed. Index 0 = first item = 'apple'." },
        { q: "How do you add 'grapes' to a list called fruits?", opts: ["fruits.add('grapes')", "fruits.insert('grapes')", "fruits.append('grapes')", "fruits + 'grapes'"], ans: 2, exp: "append() adds an item to the END of a list." },
        { q: "What does len([10, 20, 30, 40]) return?", opts: ["10", "4", "40", "100"], ans: 1, exp: "len() counts the number of items. This list has 4 items." }
      ],
      defaultCode: `# Create your own shopping cart!
cart = ["Rice 5kg", "Milk 2L", "Bread", "Eggs 12"]
prices = [250, 90, 40, 84]

print("🛒 Shopping Cart:")
total = 0
for i, item in enumerate(cart):
    print(f"  {i+1}. {item} — ₹{prices[i]}")
    total += prices[i]

print(f"\nTotal: ₹{total}")`
    },
    {
      id: 4,
      title: "Dictionaries — Key-Value Data",
      description: "Store structured data like contacts, product info, or config settings.",
      content: [
        { type: "concept", title: "📒 Dictionary = Contact Book", text: "A dictionary stores data in KEY: VALUE pairs. Like a contact book — name (key) maps to phone number (value).\n\nDictionaries are perfect for structured data where each piece of information has a label.\n\nExample: A person has name, age, city, salary — each is a key with its own value." },
        { type: "code", label: "Creating and using dictionaries", language: "python", code: `# Create a dictionary
employee = {
    "name": "Priya Sharma",
    "age": 28,
    "city": "Mumbai",
    "salary": 75000,
    "is_manager": False
}

# Access values using keys
print(employee["name"])    # Priya Sharma
print(employee["salary"])  # 75000

# Safe access (no error if key missing)
print(employee.get("department", "Not specified"))

# Add or update a key
employee["department"] = "Data Analytics"
employee["salary"] = 82000  # Update existing

# Delete a key
del employee["is_manager"]

# Loop through all key-value pairs
for key, value in employee.items():
    print(f"{key}: {value}")` },
        { type: "code", label: "List of dictionaries — real-world data structure", language: "python", code: `# This is how real data looks — list of dictionaries
# Like rows in a spreadsheet!
employees = [
    {"name": "Priya", "dept": "Data", "salary": 75000},
    {"name": "Raj",   "dept": "IT",   "salary": 82000},
    {"name": "Ananya","dept": "Data", "salary": 68000},
    {"name": "Karan", "dept": "HR",   "salary": 55000},
]

# Find all Data department employees
data_team = [e for e in employees if e["dept"] == "Data"]
print(data_team)

# Calculate average salary
avg = sum(e["salary"] for e in employees) / len(employees)
print(f"Average salary: ₹{avg:,.2f}")

# Get all names
names = [e["name"] for e in employees]
print("Team:", names)` },
        { type: "realworld", title: "🌍 Real World: Swiggy Restaurant Data", text: "Each restaurant on Swiggy is stored as a dictionary: restaurant = {'name': 'Biryani Blues', 'rating': 4.2, 'delivery_time': 35, 'cuisine': ['Biryani', 'Mughlai'], 'is_open': True}. Every card you see in the app comes from one dictionary in a massive list." }
      ],
      quiz: [
        { q: "How do you access the 'city' value in: person = {'name':'Raj', 'city':'Delhi'}?", opts: ["person.city", "person[0]", "person['city']", "person->city"], ans: 2, exp: "Dictionary values are accessed with their key in square brackets: dict['key']." },
        { q: "What method loops through all key-value pairs?", opts: [".keys()", ".pairs()", ".items()", ".values()"], ans: 2, exp: ".items() returns each key-value pair as a tuple. Use with: for key, value in dict.items()." },
        { q: "How do you add a new key 'email' to a dictionary called person?", opts: ["person.add('email','x@y.com')", "person['email'] = 'x@y.com'", "person.insert('email','x@y.com')", "person.email = 'x@y.com'"], ans: 1, exp: "Simply assign to a new key: person['email'] = 'x@y.com' adds it if new, updates if exists." }
      ],
      defaultCode: `# Create a product dictionary and analyse it
product = {
    "name": "Samsung Galaxy S24",
    "brand": "Samsung",
    "price": 79999,
    "rating": 4.5,
    "in_stock": True,
    "category": "Smartphones"
}

print("📱 Product Details:")
for key, value in product.items():
    print(f"  {key.title()}: {value}")`
    },
    {
      id: 5,
      title: "Functions — Reusable Code Blocks",
      description: "Write code once, use it a thousand times — the foundation of good programming.",
      content: [
        { type: "concept", title: "⚙️ Function = A Machine You Build Once", text: "A function is like a vending machine. You built the machine once (defined the function). Now anyone can put in coins (inputs) and get snacks out (output) — without knowing how the machine works inside.\n\nWhy functions?\n• DRY principle: Don't Repeat Yourself\n• If code changes, update ONE place instead of 100 places\n• Makes code readable and testable" },
        { type: "code", label: "Defining and calling functions", language: "python", code: `# Define a function using 'def'
def greet(name):
    """This function greets a person by name."""
    message = f"Hello, {name}! Welcome to LearnDataSkills!"
    return message

# CALL the function
result = greet("Priya")
print(result)

# Function with multiple inputs
def calculate_emi(principal, rate, months):
    """Calculate EMI for a loan."""
    r = rate / 100 / 12  # monthly rate
    emi = principal * r * (1+r)**months / ((1+r)**months - 1)
    return round(emi, 2)

# Calculate home loan EMI
emi = calculate_emi(5000000, 8.5, 240)  # 50L, 8.5%, 20 years
print(f"Monthly EMI: ₹{emi:,}")

# Default parameter values
def discount_price(price, discount_percent=10):
    return price * (1 - discount_percent/100)

print(discount_price(1000))      # 10% off = 900
print(discount_price(1000, 20))  # 20% off = 800` },
        { type: "code", label: "Functions for data analysis tasks", language: "python", code: `# Reusable data analysis functions
def get_stats(numbers):
    """Returns key statistics for a list of numbers."""
    return {
        "count": len(numbers),
        "sum": sum(numbers),
        "average": sum(numbers) / len(numbers),
        "minimum": min(numbers),
        "maximum": max(numbers)
    }

sales = [12000, 15000, 9800, 22000, 18500, 13000, 25000]
stats = get_stats(sales)

print("📊 Sales Statistics:")
for key, value in stats.items():
    print(f"  {key.title()}: ₹{value:,.2f}")` },
        { type: "realworld", title: "🌍 Real World: Google Maps Distance Calculation", text: "Google Maps has a function: calculate_distance(location_a, location_b). This function runs millions of times per second — every time anyone checks directions. They wrote it ONCE and call it everywhere. That's the power of functions." }
      ],
      quiz: [
        { q: "What keyword defines a function in Python?", opts: ["function", "func", "def", "define"], ans: 2, exp: "def is Python's keyword for defining a function. Example: def my_function():" },
        { q: "What does return do in a function?", opts: ["Prints the result", "Sends a value back to whoever called the function", "Ends the program", "Creates a new variable"], ans: 1, exp: "return sends a value back out of the function so it can be stored or used." },
        { q: "What is a default parameter?", opts: ["A parameter that cannot be changed", "A parameter value used when no argument is provided", "The first parameter always", "A required parameter"], ans: 1, exp: "Default parameters have a preset value used if the caller doesn't provide one." }
      ],
      defaultCode: `# Write a function to calculate GST on a price
def calculate_gst(price, gst_rate=18):
    """
    Calculate price with GST.
    Default GST rate is 18%.
    """
    gst_amount = price * gst_rate / 100
    total = price + gst_amount
    return {
        "original": price,
        "gst": gst_amount,
        "total": total
    }

result = calculate_gst(10000)
print(f"Price: ₹{result['original']:,}")
print(f"GST (18%): ₹{result['gst']:,}")
print(f"Total: ₹{result['total']:,}")`
    },
    {
      id: 6,
      title: "NumPy — Fast Number Crunching",
      description: "Process millions of numbers instantly — the engine behind all data science.",
      content: [
        { type: "concept", title: "🔢 NumPy — Python's Calculator on Steroids", text: "NumPy (Numerical Python) lets you do math on entire arrays of numbers at once — no loops needed.\n\nWhy NumPy?\n• 50x FASTER than regular Python lists for numbers\n• Works on entire arrays at once (vectorized)\n• Foundation of pandas, matplotlib, scikit-learn\n• Used by NASA, CERN, financial companies\n\nA NumPy array is like a list, but optimised purely for numbers." },
        { type: "code", label: "NumPy basics", language: "python", code: `import numpy as np

# Create arrays
scores = np.array([85, 92, 78, 95, 88, 73, 96])
prices = np.array([999, 1499, 2999, 4999, 599])

# Statistics — all in one line, no loops!
print("Mean:", np.mean(scores))      # average
print("Median:", np.median(scores))  # middle value
print("Std Dev:", np.std(scores))    # spread
print("Max:", np.max(scores))
print("Min:", np.min(scores))

# Math on entire array at once
prices_usd = prices / 83.5  # Convert ₹ to $
print(prices_usd)

discounted = prices * 0.85  # 15% discount on all
print(discounted)

# Boolean filtering — find values above average
above_avg = scores[scores > np.mean(scores)]
print("Above average scores:", above_avg)` },
        { type: "code", label: "NumPy for data analysis", language: "python", code: `import numpy as np

# Monthly sales data
monthly_sales = np.array([42000, 55000, 48000, 67000, 73000,
                           61000, 89000, 72000, 65000, 78000,
                           92000, 105000])
months = ['Jan','Feb','Mar','Apr','May','Jun',
          'Jul','Aug','Sep','Oct','Nov','Dec']

# Business insights
print(f"Annual Revenue: ₹{np.sum(monthly_sales):,}")
print(f"Average Monthly: ₹{np.mean(monthly_sales):,.0f}")
print(f"Best Month: {months[np.argmax(monthly_sales)]}")
print(f"Worst Month: {months[np.argmin(monthly_sales)]}")

# Growth rate month over month
growth = np.diff(monthly_sales) / monthly_sales[:-1] * 100
print("\nMonth-over-Month Growth:")
for i, g in enumerate(growth):
    print(f"  {months[i]} → {months[i+1]}: {g:+.1f}%")` },
        { type: "realworld", title: "🌍 Real World: Stock Market Analysis", text: "Every stock market analysis tool uses NumPy. When Zerodha shows you 52-week high/low, moving averages, RSI indicators — all of that is NumPy calculating over arrays of daily closing prices. np.mean(prices[-50:]) = 50-day moving average." }
      ],
      quiz: [
        { q: "How do you import NumPy?", opts: ["import numpy", "import numpy as np", "from numpy import *", "load numpy"], ans: 1, exp: "import numpy as np is the universal convention. np is the standard alias." },
        { q: "How do you find the average of a NumPy array called 'data'?", opts: ["data.mean()", "np.mean(data)", "Both work!", "average(data)"], ans: 2, exp: "Both np.mean(data) and data.mean() work in NumPy. Both are correct." },
        { q: "NumPy is faster than Python lists because:", opts: ["It's written in Java", "It processes entire arrays at once without Python loops", "It uses more RAM", "It's newer software"], ans: 1, exp: "NumPy uses vectorized C operations under the hood — no slow Python loops." }
      ],
      defaultCode: `import numpy as np

# Student marks analysis
marks = np.array([72, 85, 91, 68, 79, 94, 55, 88, 76, 83])

print("📊 Class Report:")
print(f"Students: {len(marks)}")
print(f"Average: {np.mean(marks):.1f}")
print(f"Highest: {np.max(marks)}")
print(f"Lowest: {np.min(marks)}")

passed = marks[marks >= 60]
print(f"Passed: {len(passed)}/{len(marks)}")`
    },
    {
      id: 7,
      title: "Pandas — Data Analysis Library",
      description: "Work with spreadsheet-like data in Python — read, clean, filter, and analyse.",
      content: [
        { type: "concept", title: "🐼 Pandas = Excel in Python (But 100x More Powerful)", text: "Pandas is THE most important library for data analysis. It gives you DataFrames — think of them as Excel sheets you can code.\n\nWith pandas you can:\n• Load CSV, Excel, SQL data in one line\n• Filter, sort, group data easily\n• Handle missing values\n• Merge multiple datasets\n• Process millions of rows in seconds" },
        { type: "code", label: "Loading and exploring data", language: "python", code: `import pandas as pd

# Load data (CSV file from your computer or URL)
df = pd.read_csv('sales_data.csv')
# df = pd.read_excel('data.xlsx')
# df = pd.read_sql('SELECT * FROM orders', connection)

# First look at your data
print(df.head())      # first 5 rows
print(df.shape)       # (rows, columns)
print(df.dtypes)      # data type of each column
print(df.describe())  # statistics for number columns
print(df.info())      # overview including missing values

# Check for missing data
print(df.isnull().sum())  # missing count per column` },
        { type: "code", label: "Filtering, selecting, and transforming", language: "python", code: `import pandas as pd

# Assume we have a sales DataFrame
# Filter rows (like SQL WHERE)
mumbai_sales = df[df['city'] == 'Mumbai']
big_orders = df[df['amount'] > 5000]
recent = df[df['date'] >= '2024-01-01']

# Select specific columns (like SQL SELECT)
names_amounts = df[['customer_name', 'amount']]

# Add a new calculated column
df['gst_amount'] = df['amount'] * 0.18
df['total_with_gst'] = df['amount'] + df['gst_amount']

# Group by — like SQL GROUP BY
city_summary = df.groupby('city').agg(
    total_sales=('amount', 'sum'),
    avg_order=('amount', 'mean'),
    order_count=('amount', 'count')
).reset_index()

print(city_summary.sort_values('total_sales', ascending=False))` },
        { type: "code", label: "Cleaning messy data", language: "python", code: `# Handle missing values
df.dropna()                          # remove all rows with any missing value
df['phone'].fillna('Unknown', inplace=True)  # fill missing phones
df['amount'].fillna(df['amount'].mean(), inplace=True)  # fill with average

# Remove duplicates
df.drop_duplicates(inplace=True)
df.drop_duplicates(subset=['email'], inplace=True)  # unique emails

# Fix data types
df['date'] = pd.to_datetime(df['date'])
df['amount'] = pd.to_numeric(df['amount'], errors='coerce')

# Rename columns
df.rename(columns={'amt': 'amount', 'cust': 'customer'}, inplace=True)

# Export cleaned data
df.to_csv('clean_sales.csv', index=False)` },
        { type: "realworld", title: "🌍 Real World: COVID-19 Data Analysis", text: "During COVID, health ministries worldwide used pandas to analyse daily case data: pd.read_csv('covid_data.csv'), then df.groupby('state')['cases'].sum() to find worst-hit states. Government decisions on lockdowns were made based on pandas DataFrames." }
      ],
      quiz: [
        { q: "How do you load a CSV file in pandas?", opts: ["pd.open_csv('file.csv')", "pd.load('file.csv')", "pd.read_csv('file.csv')", "pandas.csv('file.csv')"], ans: 2, exp: "pd.read_csv() is the standard way to load CSV files into a DataFrame." },
        { q: "How do you filter rows where city is 'Delhi'?", opts: ["df.filter(city='Delhi')", "df[df['city'] == 'Delhi']", "df.where(city, 'Delhi')", "df.select(city='Delhi')"], ans: 1, exp: "df[condition] filters a DataFrame. df['city']=='Delhi' creates a True/False mask." },
        { q: "What does df.groupby('city')['amount'].sum() do?", opts: ["Sort amounts by city", "Sum all amounts regardless of city", "Calculate total amount for each city separately", "Count rows per city"], ans: 2, exp: "groupby('city') splits data by city, then .sum() adds up amounts within each city group." }
      ],
      defaultCode: `import pandas as pd

# Create a sample DataFrame (like reading a CSV)
data = {
    'name': ['Priya','Raj','Ananya','Karan','Swati'],
    'city': ['Mumbai','Delhi','Mumbai','Bangalore','Delhi'],
    'sales': [45000, 62000, 38000, 71000, 55000]
}
df = pd.DataFrame(data)

print("Sales by City:")
summary = df.groupby('city')['sales'].agg(['sum','mean','count'])
print(summary)`
    },
    {
      id: 8,
      title: "Data Visualisation with Matplotlib",
      description: "Turn numbers into charts and graphs that anyone can understand.",
      content: [
        { type: "concept", title: "📊 Why Visualise Data?", text: "A table of 1000 numbers tells you nothing at a glance. A bar chart of those same numbers immediately shows you which category is highest, which is trending up, which is an outlier.\n\n'A picture is worth a thousand words' — in data, a chart is worth a thousand rows.\n\nMatplotlib is Python's main charting library. Seaborn makes Matplotlib charts beautiful with less code." },
        { type: "code", label: "Bar chart, Line chart, Pie chart", language: "python", code: `import matplotlib.pyplot as plt

# 1. BAR CHART — compare categories
cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai']
sales = [92000, 78000, 65000, 54000]

plt.figure(figsize=(8, 5))
plt.bar(cities, sales, color=['#2563eb','#059669','#d97706','#dc2626'])
plt.title('Sales by City — Q1 2024', fontsize=14, fontweight='bold')
plt.xlabel('City')
plt.ylabel('Sales (₹)')
plt.tight_layout()
plt.savefig('bar_chart.png')  # save as image
plt.show()

# 2. LINE CHART — show trends over time
months = ['Jan','Feb','Mar','Apr','May','Jun']
revenue = [42000, 55000, 48000, 67000, 73000, 81000]

plt.figure(figsize=(8, 4))
plt.plot(months, revenue, marker='o', color='#2563eb', linewidth=2)
plt.title('Monthly Revenue Trend')
plt.fill_between(range(len(months)), revenue, alpha=0.1, color='#2563eb')
plt.show()` },
        { type: "code", label: "Histogram and Scatter plot", language: "python", code: `import matplotlib.pyplot as plt
import numpy as np

# 3. HISTOGRAM — distribution of values
salaries = [35000,42000,55000,62000,48000,75000,90000,
            52000,68000,44000,58000,80000,95000,47000]

plt.figure(figsize=(8, 4))
plt.hist(salaries, bins=8, color='#4f46e5', edgecolor='white')
plt.title('Salary Distribution in Company')
plt.xlabel('Salary (₹)')
plt.ylabel('Number of Employees')
plt.show()

# 4. SCATTER PLOT — relationship between two variables
experience = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15]
salary =     [30,38,45,52,60,68,72,80,90, 100,120]

plt.figure(figsize=(7, 5))
plt.scatter(experience, salary, color='#059669', s=100, alpha=0.8)
plt.title('Experience vs Salary')
plt.xlabel('Years of Experience')
plt.ylabel('Salary (₹ thousands)')
plt.show()` },
        { type: "realworld", title: "🌍 Real World: SEBI Stock Market Reports", text: "Every SEBI annual report uses Python Matplotlib charts to show market trends, trading volumes, and sector performance. Those professional-looking charts in financial reports are literally plt.bar() and plt.plot() with good colour choices." }
      ],
      quiz: [
        { q: "What is Matplotlib used for?", opts: ["Database management", "Web development", "Creating charts and visualisations", "Machine learning"], ans: 2, exp: "Matplotlib is Python's core data visualisation library for creating charts and graphs." },
        { q: "Which chart is best for showing a trend over time?", opts: ["Pie chart", "Bar chart", "Line chart", "Scatter plot"], ans: 2, exp: "Line charts connect data points over time, making trends (up/down patterns) immediately visible." },
        { q: "What does plt.show() do?", opts: ["Saves the chart to disk", "Displays the chart on screen", "Closes all charts", "Starts a new chart"], ans: 1, exp: "plt.show() renders and displays the chart you've built in the browser or window." }
      ],
      defaultCode: `import matplotlib.pyplot as plt

# Monthly revenue data
months = ['Jan','Feb','Mar','Apr','May','Jun']
revenue = [42000, 55000, 48000, 67000, 73000, 81000]

plt.figure(figsize=(9, 5))
bars = plt.bar(months, revenue, color='#2563eb', width=0.6)
plt.title('Monthly Revenue 2024', fontsize=14, fontweight='bold')
plt.ylabel('Revenue (₹)')

# Add value labels on bars
for bar, val in zip(bars, revenue):
    plt.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 500,
             f'₹{val:,}', ha='center', fontsize=10)

plt.tight_layout()
plt.show()`
    },
    {
      id: 9,
      title: "Conditions & Error Handling",
      description: "Make your code smart — handle different situations and errors gracefully.",
      content: [
        { type: "concept", title: "🚦 If-Else — Teaching Code to Make Decisions", text: "Every app makes thousands of decisions per second. 'Is the user logged in? Show dashboard or login page.' 'Is stock available? Show add to cart or out of stock.'\n\nif-elif-else is how you teach Python to make decisions." },
        { type: "code", label: "If-elif-else conditions", language: "python", code: `# Simple if-else
score = 78

if score >= 90:
    grade = "A — Excellent!"
elif score >= 75:
    grade = "B — Good job!"
elif score >= 60:
    grade = "C — Keep improving"
else:
    grade = "F — Please study more"

print(f"Score: {score} → {grade}")

# Nested conditions — multiple checks
age = 22
has_id = True
balance = 5000

if age >= 18:
    if has_id:
        if balance >= 500:
            print("✅ Loan approved!")
        else:
            print("❌ Insufficient balance")
    else:
        print("❌ ID required")
else:
    print("❌ Must be 18+ to apply")` },
        { type: "code", label: "Try-Except — handling errors gracefully", language: "python", code: `# Without error handling — program CRASHES
# int("hello")  ← this would crash your program!

# WITH error handling — program continues smoothly
def safe_divide(a, b):
    try:
        result = a / b
        return result
    except ZeroDivisionError:
        return "❌ Cannot divide by zero!"
    except TypeError:
        return "❌ Please provide numbers only"

print(safe_divide(100, 5))    # 20.0
print(safe_divide(100, 0))    # ❌ Cannot divide by zero!
print(safe_divide(100, "x"))  # ❌ Please provide numbers only

# Real-world example: reading a file that might not exist
def load_data(filename):
    try:
        df = pd.read_csv(filename)
        return df
    except FileNotFoundError:
        print(f"File '{filename}' not found!")
        return None` },
        { type: "realworld", title: "🌍 Real World: UPI Payment Failure Messages", text: "When a UPI payment fails, you see a specific message: 'Insufficient balance', 'Bank server down', 'Invalid UPI ID'. Each of these is a different exception caught by try-except in the payment app's Python backend. Without it, your app would just crash." }
      ],
      quiz: [
        { q: "What does elif mean?", opts: ["Else if — another condition to check", "End if", "Equal if", "Empty if"], ans: 0, exp: "elif = 'else if'. It adds more conditions to check if the previous if was False." },
        { q: "What does try-except do?", opts: ["Makes code run faster", "Catches errors and handles them gracefully instead of crashing", "Tests code automatically", "Repeats code until it works"], ans: 1, exp: "try-except catches runtime errors so your program can handle them and continue running." },
        { q: "What error does int('hello') cause?", opts: ["ZeroDivisionError", "FileNotFoundError", "ValueError", "SyntaxError"], ans: 2, exp: "ValueError occurs when a value has the wrong format for the operation — 'hello' can't be converted to an integer." }
      ],
      defaultCode: `# Smart credit score checker
def check_loan_eligibility(age, salary, credit_score):
    try:
        if not isinstance(salary, (int, float)):
            raise ValueError("Salary must be a number")
        
        if age < 21:
            return "❌ Must be at least 21 years old"
        if salary < 25000:
            return "❌ Minimum salary ₹25,000 required"
        if credit_score < 650:
            return "❌ Credit score too low (need 650+)"
        if credit_score >= 750 and salary >= 50000:
            return "✅ Approved! Best interest rate offered"
        return "✅ Approved for standard loan"
    except ValueError as e:
        return f"Error: {e}"

print(check_loan_eligibility(28, 65000, 780))
print(check_loan_eligibility(19, 65000, 780))
print(check_loan_eligibility(28, 15000, 780))`
    },
    {
      id: 10,
      title: "Complete Data Analysis Project",
      description: "Build a full end-to-end data analysis pipeline using everything you've learned.",
      content: [
        { type: "concept", title: "🚀 Real Project: Sales Analysis Report", text: "You are a Data Analyst at an Indian retail company. Your CEO wants a complete sales analysis. Let's build the entire pipeline:\n\n1. Load data with pandas\n2. Clean messy data\n3. Analyse with groupby and aggregations\n4. Find insights\n5. Visualise with matplotlib\n6. Present findings" },
        { type: "code", label: "Complete end-to-end analysis", language: "python", code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# ─── STEP 1: Load Data ───────────────────────────────
df = pd.read_csv('sales_2024.csv')
print(f"Loaded {df.shape[0]:,} rows, {df.shape[1]} columns")

# ─── STEP 2: Clean Data ──────────────────────────────
df.drop_duplicates(inplace=True)
df.dropna(subset=['amount', 'city'], inplace=True)
df['date'] = pd.to_datetime(df['date'])
df['month'] = df['date'].dt.month_name()

# ─── STEP 3: Overall KPIs ────────────────────────────
kpis = {
    'Total Orders': len(df),
    'Total Revenue': f"₹{df['amount'].sum():,.0f}",
    'Avg Order': f"₹{df['amount'].mean():,.0f}",
    'Top City': df.groupby('city')['amount'].sum().idxmax()
}
for k, v in kpis.items():
    print(f"{k}: {v}")

# ─── STEP 4: City Analysis ───────────────────────────
city_sales = df.groupby('city').agg(
    revenue=('amount','sum'),
    orders=('amount','count'),
    avg_order=('amount','mean')
).sort_values('revenue', ascending=False)

print("\nTop 5 Cities:")
print(city_sales.head())

# ─── STEP 5: Visualise ───────────────────────────────
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# Bar chart - revenue by city
city_sales['revenue'].head(6).plot(kind='bar', ax=axes[0], color='#2563eb')
axes[0].set_title('Revenue by City')
axes[0].set_xlabel('City')
axes[0].set_ylabel('Revenue (₹)')

# Line chart - monthly trend
monthly = df.groupby('month')['amount'].sum()
monthly.plot(kind='line', ax=axes[1], marker='o', color='#059669')
axes[1].set_title('Monthly Revenue Trend')

plt.tight_layout()
plt.savefig('sales_report.png', dpi=150)
plt.show()
print("\\n✅ Report saved as sales_report.png")` },
        { type: "success", title: "🎉 Python Course Complete!", text: "You can now:\n✅ Write Python programs with variables, functions, and logic\n✅ Store data in lists and dictionaries\n✅ Analyse data with NumPy (arrays, statistics)\n✅ Work with DataFrames using pandas\n✅ Create charts with Matplotlib\n✅ Handle errors gracefully\n\nYou are now ready for data science roles! Next step: practice on Kaggle datasets." }
      ],
      quiz: [
        { q: "What is the correct order for a data analysis pipeline?", opts: ["Visualise → Load → Clean → Analyse", "Load → Clean → Analyse → Visualise", "Clean → Load → Visualise → Analyse", "Analyse → Load → Clean → Visualise"], ans: 1, exp: "Always: Load data, Clean it, Analyse it, then Visualise findings. Garbage in = garbage out." },
        { q: "Which library reads CSV files?", opts: ["numpy", "matplotlib", "pandas", "math"], ans: 2, exp: "pandas (pd.read_csv) is used to load CSV, Excel, SQL data into DataFrames." },
        { q: "To save a matplotlib chart as an image file:", opts: ["plt.export('chart.png')", "plt.save('chart.png')", "plt.savefig('chart.png')", "plt.output('chart.png')"], ans: 2, exp: "plt.savefig('filename.png') saves the current chart to disk as an image file." }
      ],
      defaultCode: `import pandas as pd
import numpy as np

# Simulate a sales dataset
np.random.seed(42)
cities = ['Mumbai','Delhi','Bangalore','Chennai','Hyderabad']
data = {
    'city': np.random.choice(cities, 100),
    'amount': np.random.randint(500, 50000, 100),
    'month': np.random.choice(['Jan','Feb','Mar','Apr','May'], 100)
}
df = pd.DataFrame(data)

# Analysis
print("🏆 Top City by Revenue:")
print(df.groupby('city')['amount'].sum().sort_values(ascending=False))

print("\n📅 Monthly Revenue:")
print(df.groupby('month')['amount'].agg(['sum','count','mean']))`
    }
  ]
};

export default pythonCourse;
