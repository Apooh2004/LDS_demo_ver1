// ─── EXCEL COURSE ────────────────────────────────────────────────────────────
export const excelCourse = {
  id: "excel", title: "Excel for Data Analysis", subtitle: "From zero to dashboard builder — no prior knowledge needed", level: "Beginner", color: "#217346",
  modules: [
    { id:1, title:"Excel Interface & Navigation", description:"Get comfortable with Excel — cells, rows, columns and the ribbon.", content:[
      {type:"concept",title:"📊 Excel is the World's Most Used Data Tool",text:"Excel is used by 750 million people worldwide. Every bank, hospital, school, and business uses it. It's the first tool any data analyst must master.\n\nKey terms:\n• CELL: one box (intersection of row and column). A1 = column A, row 1\n• ROW: horizontal line of cells (1, 2, 3...)\n• COLUMN: vertical line of cells (A, B, C...)\n• RANGE: group of cells like A1:C10\n• WORKSHEET: one tab in the file\n• WORKBOOK: the entire Excel file"},
      {type:"code",label:"Essential keyboard shortcuts",language:"excel",code:`Ctrl + C       → Copy
Ctrl + V       → Paste
Ctrl + Z       → Undo
Ctrl + S       → Save
Ctrl + Home    → Go to cell A1
Ctrl + End     → Go to last used cell
Ctrl + Arrow   → Jump to edge of data
F2             → Edit current cell
Alt + Enter    → New line inside a cell
Ctrl + Shift + L → Add/remove filters`},
      {type:"tip",title:"💡 The Formula Bar",text:"Click any cell, look at the bar at the top — it shows what's actually INSIDE that cell. A cell might SHOW '₹10,000' but the formula bar shows =B2*C2. That's how you debug formulas."},
      {type:"realworld",title:"🌍 Real World: HR Department",text:"Every HR team tracks employee attendance, salary, leaves in Excel. The sheet has columns: Employee ID, Name, Department, Salary, Days Present. Rows = each employee. This is the most basic use of Excel — and it runs every company's HR."}
    ], quiz:[
      {q:"What is cell B3?",opts:["Row B, Column 3","Column B, Row 3","The 3rd cell in the spreadsheet","None of the above"],ans:1,exp:"Cell references = Column letter first, then Row number. B3 = Column B, Row 3."},
      {q:"What does Ctrl+Z do?",opts:["Save the file","Undo the last action","Copy selected cells","Close the file"],ans:1,exp:"Ctrl+Z is the universal Undo shortcut in Excel (and most software)."},
      {q:"What is a workbook?",opts:["One cell","One row","The entire Excel file with all its sheets","One column"],ans:2,exp:"A workbook is the full Excel file. It can contain multiple worksheets (tabs)."}
    ], defaultCode:`=A1 + B1
=SUM(A1:A10)
=AVERAGE(B1:B10)`},
    { id:2, title:"Basic Formulas — SUM, AVERAGE, COUNT", description:"Calculate totals, averages and counts — the three formulas every Excel user needs.", content:[
      {type:"concept",title:"🧮 Formulas Always Start with =",text:"In Excel, everything that calculates MUST start with = sign. Without it, Excel treats it as text.\n\n=SUM(A1:A10) → adds up cells A1 through A10\n=AVERAGE(B1:B20) → average of B1 to B20\n=COUNT(C1:C50) → count of cells with numbers\n=COUNTA(D1:D50) → count of non-empty cells\n=MAX(E1:E100) → largest value\n=MIN(E1:E100) → smallest value"},
      {type:"code",label:"Formula examples",language:"excel",code:`=SUM(B2:B100)           → Total of column B
=AVERAGE(C2:C50)        → Average of column C
=COUNT(D2:D200)         → Count numbers in D
=COUNTA(A2:A1000)       → Count non-empty in A
=MAX(E2:E100)           → Highest value in E
=MIN(E2:E100)           → Lowest value in E
=LARGE(B2:B100, 3)      → 3rd largest value
=SMALL(B2:B100, 2)      → 2nd smallest value`},
      {type:"realworld",title:"🌍 Real World: Monthly Salary Sheet",text:"At month end, HR enters all salaries in column B. Then: =SUM(B2:B100) gives total payroll, =AVERAGE(B2:B100) gives average salary, =MAX(B2:B100) gives highest salary. Three formulas, instant answers."}
    ], quiz:[
      {q:"What does =SUM(A1:A5) calculate?",opts:["Average of A1 to A5","Total of A1 to A5","Count of A1 to A5","Maximum of A1 to A5"],ans:1,exp:"SUM adds up all values in the specified range."},
      {q:"What is the difference between COUNT and COUNTA?",opts:["No difference","COUNT counts numbers only, COUNTA counts all non-empty cells","COUNTA counts numbers, COUNT counts text","COUNT is for rows, COUNTA for columns"],ans:1,exp:"COUNT only counts cells with numbers. COUNTA counts any non-empty cell (text, numbers, dates)."},
      {q:"Formula to find the highest salary in B2:B100?",opts:["=HIGH(B2:B100)","=MAXIMUM(B2:B100)","=MAX(B2:B100)","=TOP(B2:B100)"],ans:2,exp:"MAX returns the largest value in a range."}
    ], defaultCode:`=SUM(B2:B10)
=AVERAGE(B2:B10)
=MAX(B2:B10)
=MIN(B2:B10)
=COUNT(B2:B10)`},
    { id:3, title:"IF Function — Logical Decisions", description:"Make Excel decide automatically — pass/fail, approve/reject, discount/no discount.", content:[
      {type:"concept",title:"🚦 IF = An Automatic Decision Maker",text:"IF formula checks a condition and gives different results based on TRUE or FALSE.\n\nSyntax: =IF(condition, value_if_true, value_if_false)\n\nExample: =IF(B2>=60, \"Pass\", \"Fail\")\n→ If score in B2 is 60 or more: shows 'Pass'\n→ If score is below 60: shows 'Fail'\n\nThis replaces you manually checking every single row!"},
      {type:"code",label:"IF formula examples",language:"excel",code:`=IF(B2>=60, "Pass", "Fail")
→ Grade students automatically

=IF(C2>10000, "Premium", "Standard")
→ Classify customers by spending

=IF(D2<5, "Reorder", "Sufficient")
→ Inventory management alert

=IF(E2="Mumbai", 500, 200)
→ Different delivery charges by city

Nested IF (multiple conditions):
=IF(B2>=90,"A", IF(B2>=75,"B", IF(B2>=60,"C","F")))`},
      {type:"realworld",title:"🌍 Real World: Bank Loan Approval",text:"Banks use IF to auto-approve simple loans: =IF(AND(B2>=750, C2>=300000), 'Pre-approved', 'Manual Review'). B2 = credit score, C2 = annual income. Millions of applications processed automatically with nested IF formulas."}
    ], quiz:[
      {q:"What is the syntax of the IF function?",opts:["=IF(true,false,condition)","=IF(condition,value_if_true,value_if_false)","=IF(value_if_true,condition,value_if_false)","=IF(condition,value_if_false,value_if_true)"],ans:1,exp:"IF takes 3 arguments: the condition to test, what to return if TRUE, what to return if FALSE."},
      {q:"=IF(A1>100,'High','Low') — what shows if A1=50?",opts:["High","Low","100","Error"],ans:1,exp:"A1=50 is NOT >100, so condition is FALSE. Returns the false value: 'Low'."},
      {q:"What is a nested IF?",opts:["IF inside another IF to check multiple conditions","Two separate IF formulas","IF with AND","IF without an else"],ans:0,exp:"Nested IF puts an IF inside another IF, allowing multiple conditions to be checked."}
    ], defaultCode:`=IF(B2>=60, "Pass", "Fail")

=IF(C2>50000, "Premium Customer", "Regular Customer")

Nested: =IF(D2>=90,"A",IF(D2>=75,"B",IF(D2>=60,"C","F")))`},
    { id:4, title:"VLOOKUP — Find Data from Another Table", description:"Look up information from another sheet or table — like a reference book.", content:[
      {type:"concept",title:"🔍 VLOOKUP is Like Ctrl+F But Smarter",text:"VLOOKUP searches the FIRST column of a table and returns a value from another column in the same row.\n\nReal example: You have a product ID (like P001) and want to find its name and price from a product master table. VLOOKUP does exactly that.\n\nSyntax: =VLOOKUP(what_to_find, where_to_look, which_column, exact_match)\n\nFALSE = exact match (use this for data analysis — ALWAYS)"},
      {type:"code",label:"VLOOKUP examples",language:"excel",code:`Basic VLOOKUP:
=VLOOKUP(A2, Products!A:D, 2, FALSE)
→ Find value in A2 inside Products sheet columns A-D
→ Return column 2 (product name)
→ FALSE = exact match

Get the price (column 3):
=VLOOKUP(A2, Products!A:D, 3, FALSE)

Handle errors (show blank if not found):
=IFERROR(VLOOKUP(A2,Products!A:D,2,FALSE),"Not Found")

INDEX-MATCH (better than VLOOKUP — can look LEFT):
=INDEX(B:B, MATCH(A2, C:C, 0))
→ Find A2 in column C, return same row from column B`},
      {type:"realworld",title:"🌍 Real World: Invoice Generation",text:"When you buy online, the system does a VLOOKUP: your product ID → finds product name, price, GST rate from master table, auto-fills your invoice. Every billing system uses this logic."}
    ], quiz:[
      {q:"In VLOOKUP, what does the last argument FALSE mean?",opts:["Case insensitive","Exact match required","Approximate match","Search backwards"],ans:1,exp:"FALSE means exact match — only return a result if the lookup value is found exactly. Always use FALSE for data analysis."},
      {q:"VLOOKUP searches which column of the lookup table?",opts:["Any column","The last column","The first column only","The column you specify"],ans:2,exp:"VLOOKUP always searches the LEFTMOST column of the table_array. You can only return values to the RIGHT."},
      {q:"What does IFERROR wrap around VLOOKUP do?",opts:["Makes it faster","Shows a friendly message instead of #N/A error","Finds approximate matches","Searches multiple columns"],ans:1,exp:"IFERROR catches any error and shows a custom message instead of the ugly #N/A or #REF! error."}
    ], defaultCode:`=VLOOKUP(A2, B:D, 2, FALSE)

With error handling:
=IFERROR(VLOOKUP(A2, B:D, 2, FALSE), "Not Found")

Get 3rd column:
=VLOOKUP(A2, B:D, 3, FALSE)`},
    { id:5, title:"Pivot Tables — Instant Data Summary", description:"Summarise thousands of rows in seconds — the most powerful Excel feature.", content:[
      {type:"concept",title:"🔄 Pivot Table = Instant Data Analysis",text:"A Pivot Table summarises your data automatically. You drag and drop fields, and it instantly calculates totals, averages, counts — for any combination of categories.\n\nExample: 10,000 sales rows → Pivot Table instantly shows:\n• Total sales per city\n• Average order per salesperson\n• Monthly revenue breakdown\n\nNo formulas, no coding. Just drag and drop."},
      {type:"code",label:"How to create a Pivot Table",language:"excel",code:`Step 1: Click anywhere inside your data
Step 2: Insert → PivotTable → New Worksheet → OK
Step 3: In the right panel, drag fields:

ROWS area:    City (or Category, Month, Salesperson)
COLUMNS area: Month (optional — creates a cross-tab)
VALUES area:  Sales Amount (choose: Sum/Average/Count)
FILTERS area: Year (to filter the whole pivot)

Right-click any value → "Summarize Values By" to switch
between Sum, Count, Average, Max, Min

Step 4: Refresh when data changes:
Right-click pivot table → Refresh`},
      {type:"tip",title:"💡 Slicers = Visual Filters",text:"After creating a pivot table: PivotTable Analyze → Insert Slicer. A clickable button panel appears — click any option to instantly filter the pivot table. This is how interactive dashboards are built in Excel."},
      {type:"realworld",title:"🌍 Real World: Retail Chain Monthly Review",text:"A retail chain with 500 stores uses one Excel file with all daily sales (millions of rows). One Pivot Table shows total sales by store, by product, by month — the regional manager reviews it in Monday morning meetings. All automatically updated when new data is pasted."}
    ], quiz:[
      {q:"What do you drag to the VALUES area in a Pivot Table?",opts:["Category names","Date fields","Numeric fields you want to calculate (sum/count)","Filter criteria"],ans:2,exp:"VALUES area holds numeric fields. Excel applies Sum by default, but you can change to Average, Count, Max etc."},
      {q:"How do you refresh a Pivot Table after adding new data?",opts:["Delete and recreate it","Right-click → Refresh","Press F5","Close and reopen the file"],ans:1,exp:"Right-click anywhere on the Pivot Table → Refresh updates it with the latest data."},
      {q:"What is a Slicer?",opts:["A tool to cut cells","A visual filter button for Pivot Tables","A chart type","A formula"],ans:1,exp:"Slicers are visual filter controls for Pivot Tables. Click buttons to filter instead of using dropdown menus."}
    ], defaultCode:`Pivot Table Steps:
1. Click inside your data range
2. Insert → PivotTable → OK
3. Drag "City" to ROWS
4. Drag "Sales" to VALUES (Sum)
5. Right-click pivot → Refresh when data changes`},
    { id:6, title:"Charts & Visualisation", description:"Turn your data into bar charts, line graphs, and pie charts that tell a story.", content:[
      {type:"concept",title:"📊 Choosing the Right Chart",text:"Different questions need different chart types:\n\n📊 Bar/Column Chart → Compare categories (Sales per City)\n📈 Line Chart → Show trend over time (Monthly Revenue)\n🥧 Pie/Donut Chart → Show parts of a whole (Market Share) — max 5 slices!\n⬛ Scatter Chart → Show relationship (Price vs Sales)\n📉 Area Chart → Trend + Volume (like line but filled)\n\nRule: NEVER use 3D charts. They distort values and look unprofessional."},
      {type:"code",label:"Creating charts",language:"excel",code:`Method 1 — Quick Chart:
1. Select your data (including headers)
2. Press Alt + F1  →  instant chart on same sheet
   OR
   Press F11  →  chart on new sheet

Method 2 — Choose type:
1. Select data
2. Insert → Charts → choose type
3. Resize and move it

Customise:
→ Click chart → Chart Design tab
→ Add Chart Title (click title, type new name)
→ Right-click bars → Format Data Series → change colour
→ Chart Design → Add Chart Element → Data Labels`},
      {type:"realworld",title:"🌍 Real World: Quarterly Board Presentation",text:"Every CEO presentation has charts. Those charts are Excel bar charts and line graphs, formatted with company brand colours. The data analysts build the underlying pivot tables, the charts auto-update, and the management presents them. Learning this = being that analyst."}
    ], quiz:[
      {q:"Which chart type is best for showing monthly sales trend over a year?",opts:["Pie Chart","Line Chart","Bar Chart","Scatter Plot"],ans:1,exp:"Line charts show trends over time. Connecting points with a line makes upward/downward trends immediately visible."},
      {q:"Maximum recommended slices for a Pie Chart?",opts:["3","5","10","No limit"],ans:1,exp:"Pie charts become unreadable with too many slices. Use maximum 5 slices; combine the rest into 'Other'."},
      {q:"How do you add data labels to a chart?",opts:["Insert → Labels","Right-click chart → Add Data Labels","Format → Labels","Chart Tools → Data"],ans:1,exp:"Right-click any bar/line/slice → Add Data Labels to show values directly on the chart."}
    ], defaultCode:`Chart Creation Steps:
1. Select A1:B13 (Month + Revenue columns)
2. Insert → Recommended Charts
3. Choose Line Chart → OK
4. Click the title, rename it "Monthly Revenue 2024"
5. Right-click line → Format → change colour to blue`},
    { id:7, title:"Conditional Formatting", description:"Automatically colour-code cells based on values — spot patterns instantly.", content:[
      {type:"concept",title:"🎨 Conditional Formatting = Automatic Traffic Lights",text:"Conditional Formatting colours cells automatically based on rules — no manual highlighting.\n\nExamples:\n• Red for low stock, Green for sufficient\n• Colour scale: Red=low sales, Yellow=average, Green=high\n• Data bars — mini bar chart inside each cell\n• Icon sets — arrows showing up/down trends\n\nGo to: Home → Conditional Formatting → choose a rule"},
      {type:"code",label:"Conditional formatting rules",language:"excel",code:`Highlight cells above average:
Home → Conditional Formatting → Top/Bottom Rules → Above Average

Traffic light colours:
→ Highlight Cells Rules → Greater Than → 80 → Green
→ Highlight Cells Rules → Between → 50, 80 → Yellow
→ Highlight Cells Rules → Less Than → 50 → Red

Colour Scale (automatic gradient):
→ Colour Scales → Green-Yellow-Red
  (Highest = green, middle = yellow, lowest = red)

Data Bars (mini bar chart in cell):
→ Data Bars → Gradient Fill → Blue

Icon Sets (arrows/circles):
→ Icon Sets → 3 Arrows → up/flat/down

Custom formula (highlight entire row if late):
→ New Rule → Use Formula
→ Formula: =$D2="Late"  ($ locks column D)`},
      {type:"realworld",title:"🌍 Real World: Sales KPI Dashboard",text:"Sales dashboards use conditional formatting so a manager sees at a glance which territories are red (below target), yellow (close), or green (above target). No need to read numbers — colours tell the story instantly."}
    ], quiz:[
      {q:"What does a Colour Scale conditional format do?",opts:["Formats one specific value","Changes the sheet background","Applies a gradient of colours based on relative values (low=red, high=green)","Highlights duplicate values"],ans:2,exp:"Colour Scales apply a colour gradient — automatically calculated based on the range of values."},
      {q:"How do you highlight an entire row based on a cell value?",opts:["Use normal highlighting","Conditional Formatting → New Rule → Use a formula","Select the row manually","Insert → Row Format"],ans:1,exp:"Use 'Use a formula' rule and lock the column with $ (like =$C2='Late') to apply formatting across the entire row."},
      {q:"What are Data Bars in conditional formatting?",opts:["Charts added next to the data","Mini bar charts drawn INSIDE each cell proportional to the value","Blue-coloured cells","Bars that separate rows"],ans:1,exp:"Data Bars draw mini horizontal bars inside cells — longer bar = higher value. No separate chart needed."}
    ], defaultCode:`Conditional Formatting Steps:
1. Select the sales column (e.g., B2:B50)
2. Home → Conditional Formatting → Color Scales
3. Choose Green-Yellow-Red
   (Green=highest sales, Red=lowest)

For custom rule:
1. Select entire data range A2:F50
2. Conditional Formatting → New Rule → Use a formula
3. Formula: =$E2="Overdue"
4. Choose red background → OK`},
    { id:8, title:"Data Cleaning in Excel", description:"Fix messy data — remove duplicates, trim spaces, fix formats.", content:[
      {type:"concept",title:"🧹 Real Data is Always Messy",text:"When you receive data from forms, exports, or other people — it's never clean.\n\nCommon problems:\n• Extra spaces ('  Mumbai  ' instead of 'Mumbai')\n• Inconsistent case ('mumbai', 'MUMBAI', 'Mumbai')\n• Duplicate rows\n• Dates stored as text\n• Numbers stored as text (can't SUM them)\n• Missing values\n\nThese cause wrong calculations, incorrect lookups, and misleading reports."},
      {type:"code",label:"Data cleaning formulas",language:"excel",code:`Remove extra spaces:
=TRIM(A2)           → Removes leading/trailing/extra spaces

Fix text case:
=UPPER(A2)          → MUMBAI
=LOWER(A2)          → mumbai
=PROPER(A2)         → Mumbai

Extract parts of text:
=LEFT(A2, 3)        → First 3 characters
=RIGHT(A2, 4)       → Last 4 characters
=MID(A2, 5, 3)      → 3 chars starting at position 5
=LEN(A2)            → Count characters

Find & Replace in text:
=SUBSTITUTE(A2, "-", "")  → Remove all hyphens from A2

Convert text to number:
=VALUE(A2)          → Converts text "1234" to number 1234

Remove Duplicates:
Data tab → Remove Duplicates → select columns → OK`},
      {type:"realworld",title:"🌍 Real World: Customer Database Cleanup",text:"A telecom company's customer database had 2 million records with 40% having data issues. Cleaning with Excel/Python saved them from sending bills to wrong addresses. Data cleaning is 80% of a real data analyst's job."}
    ], quiz:[
      {q:"Which formula removes extra spaces from cell A2?",opts:["=CLEAN(A2)","=TRIM(A2)","=STRIP(A2)","=REMOVE(A2)"],ans:1,exp:"TRIM removes leading spaces, trailing spaces, and extra spaces between words."},
      {q:"How do you remove duplicate rows in Excel?",opts:["Ctrl+D","Data → Remove Duplicates","Home → Delete → Duplicates","Filter → Remove Duplicates"],ans:1,exp:"Data tab → Remove Duplicates → choose which columns define a duplicate → OK."},
      {q:"A number is stored as text (shows '1234' left-aligned). How to fix?",opts:["=NUMBER(A2)","=INT(A2)","=VALUE(A2)","=TEXT(A2,'0')"],ans:2,exp:"=VALUE() converts text that looks like a number into an actual numeric value."}
    ], defaultCode:`Clean a phone number column:
=TRIM(SUBSTITUTE(A2, "-", ""))
→ Remove hyphens and extra spaces

=PROPER(B2)
→ Fix name case to Title Case

=IF(ISNUMBER(VALUE(C2)), "Number", "Text")
→ Check if cell is a number or text`},
    { id:9, title:"Excel Dashboard Building", description:"Combine charts, pivot tables, and slicers into a professional interactive dashboard.", content:[
      {type:"concept",title:"🖥️ Dashboard = Your Data Story on One Screen",text:"A dashboard combines multiple charts, KPI numbers, and filters on one sheet so a manager can understand the business at a glance.\n\nGood dashboard rules:\n1. Max 5-7 visuals on one screen\n2. Use 2-3 colours only (your brand colours)\n3. Put the most important KPI top-left\n4. Remove gridlines (View → uncheck Gridlines)\n5. Use shapes for KPI cards\n6. Title clearly — 'Sales Dashboard — Q1 2024'"},
      {type:"code",label:"Dashboard building steps",language:"excel",code:`Step 1: Create a dedicated 'Dashboard' sheet
Step 2: Remove gridlines (View → uncheck Gridlines)
Step 3: Set a grey/white background

Step 4: Create KPI Cards
→ Insert → Shapes → Rectangle (rounded)
→ Format with blue fill, white text
→ In a cell inside: type =SUM(Sales!B:B)
→ Link textbox to cell: click textbox, type =A1 in formula bar

Step 5: Add Pivot Charts (linked to pivot tables)
→ Click pivot table → PivotTable Analyze → PivotChart

Step 6: Add Slicers
→ Insert → Slicer → choose fields
→ Position nicely at the top for filters

Step 7: Remove chart borders and gridlines
Step 8: Align everything using Arrange tools`},
      {type:"realworld",title:"🌍 Real World: CFO Morning Dashboard",text:"Every CFO opens one Excel dashboard at 9am: Revenue YTD, Expenses vs Budget, Cash Flow, Top/Bottom 5 products. Built by one analyst, used by the entire leadership team. This skill makes you invaluable."}
    ], quiz:[
      {q:"How many main colours should a professional dashboard use?",opts:["As many as possible","1 colour only","2-3 colours","5-7 colours"],ans:2,exp:"2-3 colours maximum. More colours create visual noise and look unprofessional. Stick to brand colours."},
      {q:"What makes a dashboard 'interactive'?",opts:["Animations and transitions","Slicers and filters that update all visuals simultaneously","Bright colours","Many charts"],ans:1,exp:"Slicers are click-able filters linked to pivot tables. Clicking one slicer updates ALL connected charts and tables instantly."},
      {q:"How do you remove gridlines from a dashboard sheet?",opts:["Delete all cells","Format → Remove Grid","View tab → uncheck Gridlines","Right-click → Remove Grid"],ans:2,exp:"View tab → uncheck 'Gridlines' removes the grey grid, giving a clean dashboard background."}
    ], defaultCode:`Dashboard Quick Checklist:
✓ Dedicated sheet named 'Dashboard'
✓ Gridlines OFF (View → uncheck)
✓ 3 KPI cards at top (Total Sales, Orders, Avg Order)
✓ 1 main bar/column chart (Sales by City)
✓ 1 line chart (Monthly Trend)
✓ Slicers for Year and Region
✓ Consistent colour scheme (2-3 colours only)
✓ Clear title with date range`},
    { id:10, title:"Excel Project — Full Sales Report", description:"Build a complete sales analysis report from raw data to executive dashboard.", content:[
      {type:"concept",title:"🚀 Real Project: End-to-End Sales Analysis",text:"You've been given raw sales data for the year. Your manager wants a complete report by tomorrow morning.\n\nRaw data columns: Date, Salesperson, City, Product, Category, Quantity, Unit Price, Total Amount, Status\n\nDeliverables:\n1. Clean the raw data\n2. Build 3 Pivot Tables\n3. Create 3 charts\n4. Build an executive dashboard\n5. Add slicers for interactivity"},
      {type:"code",label:"Complete project workflow",language:"excel",code:`STEP 1 — Clean Raw Data
→ Remove duplicates (Data → Remove Duplicates)
→ TRIM all text columns
→ Ensure dates are in Date format
→ Remove rows where Status = 'Cancelled'

STEP 2 — Pivot Table 1: Revenue by City
Rows: City
Values: Total Amount (Sum), Order Count (Count)
Sort: Total Amount Descending

STEP 3 — Pivot Table 2: Monthly Trend
Rows: Date (group by Month)
Values: Total Amount (Sum)

STEP 4 — Pivot Table 3: Salesperson Performance
Rows: Salesperson
Values: Total Amount (Sum), Quantity (Sum)
→ Add 'Rank' column: =RANK(B2,$B$2:$B$20,0)

STEP 5 — Charts from Pivots
→ City revenue: Clustered Column Chart
→ Monthly trend: Line Chart
→ Salesperson: Horizontal Bar Chart

STEP 6 — Dashboard Assembly
→ New sheet 'Dashboard'
→ Copy charts (paste as linked picture)
→ Add KPI cards at top
→ Add Slicers for City and Month`},
      {type:"success",title:"🎉 Excel Course Complete!",text:"You can now:\n✅ Navigate Excel confidently\n✅ Write SUM, AVERAGE, IF, VLOOKUP formulas\n✅ Build Pivot Tables for instant analysis\n✅ Create professional charts\n✅ Apply Conditional Formatting\n✅ Clean messy real-world data\n✅ Build executive dashboards\n\nWith these skills you can apply for Data Analyst, MIS Executive, and Business Analyst roles!"}
    ], quiz:[
      {q:"First step when receiving raw data to analyse?",opts:["Build charts immediately","Create pivot tables","Clean and validate the data","Send to manager"],ans:2,exp:"Always clean first — remove duplicates, fix formats, handle missing values. Analysis on dirty data gives wrong results."},
      {q:"Best way to show salespeople performance comparison?",opts:["Pie chart","Line chart","Horizontal bar chart sorted by value","Scatter plot"],ans:2,exp:"Horizontal bar charts are perfect for comparing people/categories. Sort by value so the best/worst are immediately obvious."},
      {q:"What makes an Excel report 'executive-ready'?",opts:["More data and bigger numbers","Clean formatting, clear titles, key insights highlighted, interactive filters","Colourful and artistic design","Password protection"],ans:1,exp:"Executives want clarity: clear titles, key numbers prominent, interactive filters, no clutter. They have 30 seconds to understand it."}
    ], defaultCode:`Project Completion Checklist:
✓ Data cleaned (no duplicates, no errors)
✓ Pivot 1: Revenue by City (sorted descending)
✓ Pivot 2: Monthly Trend (all 12 months)
✓ Pivot 3: Top Salesperson Rankings
✓ Column Chart for City Revenue
✓ Line Chart for Monthly Trend
✓ Dashboard sheet with all 3 charts + KPIs
✓ Slicers for City and Month
✓ Professional title: "Sales Report FY2024"`}
  ]
};

// ─── POWER BI COURSE ─────────────────────────────────────────────────────────
export const powerbICourse = {
  id:"powerbi", title:"Power BI Complete Bootcamp", subtitle:"Build stunning business dashboards without coding", level:"Intermediate", color:"#f2c811",
  modules:[
    {id:1,title:"What is Power BI?",description:"Understand Power BI's role in business intelligence and the tools it includes.",content:[
      {type:"concept",title:"📊 Power BI = Microsoft's Dashboard Tool",text:"Power BI is Microsoft's free business analytics tool. It connects to data (Excel, SQL, web), automatically creates charts, and publishes interactive dashboards online — all without writing code.\n\nWho uses it? Every major company:\n• Sales teams: track pipeline and deals\n• HR: monitor headcount and attrition\n• Finance: cash flow and P&L dashboards\n• Operations: supply chain and inventory\n\nPower BI Desktop (free download) → build reports\nPower BI Service (powerbi.com) → share online"},
      {type:"code",label:"Power BI workflow",language:"sql",code:`The Power BI Workflow:
1. GET DATA       → Connect to Excel/CSV/SQL/Web
2. TRANSFORM      → Clean and shape in Power Query
3. MODEL          → Create relationships between tables
4. VISUALISE      → Build charts and dashboards
5. PUBLISH        → Share online via Power BI Service

Key Terms:
• Report: collection of visuals on one or more pages
• Dashboard: pinned visuals from one or more reports
• Dataset: the data behind your report
• Measure: a DAX calculation (like a formula)
• Visual: a chart, table, map, or card`},
      {type:"realworld",title:"🌍 Real World: Hindustan Unilever",text:"HUL uses Power BI to track sales across 3 million retail outlets in India. Regional managers see their territory dashboard every morning — no IT request, no waiting. They filter by state, city, product category using slicers. One Power BI report replaces 20 Excel files."}
    ],quiz:[
      {q:"What is Power BI Desktop?",opts:["A cloud service for sharing reports","A free tool for building reports on your computer","A programming language","A database"],ans:1,exp:"Power BI Desktop is the free Windows application where you build reports. Power BI Service is the online platform for sharing."},
      {q:"What is a DAX Measure?",opts:["A type of chart","A calculated formula that computes dynamically","A table in the data model","A type of filter"],ans:1,exp:"DAX Measures are formulas that calculate values dynamically based on the current filter context."},
      {q:"What is Power Query used for?",opts:["Creating charts","Writing DAX","Cleaning and transforming data before loading","Publishing to the web"],ans:2,exp:"Power Query is Power BI's data transformation engine — clean, reshape, and merge data before it loads into the model."}
    ],defaultCode:`Power BI Setup:
1. Download Power BI Desktop (free) from microsoft.com
2. Click "Get Data" → Choose your source (Excel, CSV, SQL)
3. Click "Transform Data" to open Power Query
4. Clean your data (remove nulls, rename columns)
5. Click "Close & Apply" to load data
6. Drag fields to build visuals`},
    {id:2,title:"Connecting to Data Sources",description:"Load data from Excel, CSV, web pages, and SQL databases into Power BI.",content:[
      {type:"concept",title:"🔌 Power BI Connects to 200+ Data Sources",text:"Power BI can pull data from:\n• Files: Excel, CSV, PDF, JSON\n• Databases: SQL Server, MySQL, PostgreSQL, Oracle\n• Online services: SharePoint, Salesforce, Google Analytics\n• Web: any URL that shows a table\n• APIs: REST APIs\n\nYou don't need to know SQL. You just connect, and Power Query shows a preview."},
      {type:"code",label:"Getting data step by step",language:"sql",code:`From Excel:
Home → Get Data → Excel Workbook
→ Browse to your file → Select sheet → Load

From CSV:
Home → Get Data → Text/CSV
→ Browse to file → Preview → Load

From SQL Server:
Home → Get Data → SQL Server
→ Enter server name and database name
→ Choose tables → Transform or Load

From Web:
Home → Get Data → Web
→ Paste a URL (e.g., Wikipedia table)
→ Power BI auto-detects the table

Import Mode vs DirectQuery:
• Import: data copied into Power BI (faster, recommended for most)
• DirectQuery: data stays in database (always latest, slower)`},
      {type:"realworld",title:"🌍 Real World: E-commerce Analytics",text:"An e-commerce company connects Power BI directly to their MySQL database. Every morning, the dashboard shows yesterday's orders, revenue, returns — live data, no manual export. When a product goes viral, management sees the spike within hours."}
    ],quiz:[
      {q:"How many data sources can Power BI connect to approximately?",opts:["10","50","200+","500+"],ans:2,exp:"Power BI supports 200+ connectors — databases, cloud services, files, web pages, APIs and more."},
      {q:"What is the difference between Import and DirectQuery mode?",opts:["Import is for SQL, DirectQuery is for Excel","Import copies data into Power BI (faster), DirectQuery reads live from source (always fresh)","No difference","DirectQuery is always better"],ans:1,exp:"Import mode copies data and is faster. DirectQuery reads from the source in real-time, always showing the latest data but can be slower."},
      {q:"To connect to a web page table in Power BI:",opts:["Get Data → HTML","Get Data → Web → paste URL","Get Data → Internet","Import → URL"],ans:1,exp:"Home → Get Data → Web → paste the URL. Power BI automatically detects and imports tables from web pages."}
    ],defaultCode:`Load Excel data into Power BI:
1. Home → Get Data → Excel Workbook
2. Browse to your Excel file → Open
3. Check the box next to your sheet/table name
4. Click "Transform Data" (to clean first)
   OR "Load" (to load directly)
5. Your data appears in the Fields panel on the right`},
    {id:3,title:"Power Query — Transform & Clean Data",description:"Clean, reshape, and combine data using Power Query's visual interface.",content:[
      {type:"concept",title:"🔧 Power Query = Data Kitchen",text:"Before you cook a meal, you wash and chop ingredients. Power Query is where you clean your data before analysis.\n\nEvery step you take in Power Query is recorded as a 'Applied Step' on the right panel. You can go back, delete steps, or modify them at any time.\n\nThe M language runs behind the scenes — but you use the visual interface, not code."},
      {type:"code",label:"Common Power Query operations",language:"sql",code:`Remove Columns: Right-click column header → Remove
Rename Column: Double-click column header → type new name
Change Data Type: Click type icon left of column name
                  Text / Whole Number / Decimal / Date

Filter Rows: Click dropdown on column → filter like Excel
Remove Errors: Home → Remove Rows → Remove Errors
Remove Nulls: Home → Remove Rows → Remove Blank Rows

Split Column: Transform → Split Column → By Delimiter
              (e.g., split "Mumbai, Maharashtra" into two columns)

Merge Queries (like SQL JOIN):
Home → Merge Queries → choose table and matching column

Append Queries (stack tables vertically):
Home → Append Queries → combine two tables with same columns`},
      {type:"tip",title:"💡 Never Delete Original Data",text:"Power Query transforms are non-destructive — your original file is NEVER changed. Power Query just reads from it. If you make a mistake in Power Query, just delete that Applied Step."}
    ],quiz:[
      {q:"What does Merge Queries do in Power Query?",opts:["Stacks two tables on top of each other","Joins two tables based on a matching column (like SQL JOIN)","Combines columns into one","Merges cells"],ans:1,exp:"Merge Queries is Power Query's JOIN operation — connects two tables based on a common column."},
      {q:"Where are Power Query transformation steps recorded?",opts:["In a separate log file","In the Applied Steps panel on the right","In a hidden sheet","In the DAX formula bar"],ans:1,exp:"Every step appears in 'Applied Steps' on the right. You can click any step to see the data at that point."},
      {q:"Power Query changes your original Excel/CSV file?",opts:["Yes, always","Only if you click Save","No — it only reads from the source, never modifies it","Yes, if you click Apply"],ans:2,exp:"Power Query is non-destructive. It reads from the source file but never modifies it. Safe to experiment."}
    ],defaultCode:`Power Query cleaning workflow:
1. Home → Transform Data (opens Power Query Editor)
2. Remove unwanted columns (right-click → Remove)
3. Rename columns (double-click header)
4. Change types (click type icon next to column name)
5. Filter out nulls (column dropdown → Remove Empty)
6. Home → Close & Apply`},
    {id:4,title:"Data Modelling — Relationships",description:"Connect multiple tables so they filter each other — the core of Power BI.",content:[
      {type:"concept",title:"🗺️ Data Model = Your Database Map",text:"If you have multiple tables (Sales, Customers, Products, Dates), you need to tell Power BI HOW they connect. This is the Data Model.\n\nBest practice: Star Schema\n• ONE central 'Fact' table (Sales — contains numbers: amounts, quantities)\n• MULTIPLE 'Dimension' tables (Customers, Products, Dates — contain descriptions)\n• Each dimension connects to the fact table by a shared ID\n\nWhy? It makes DAX calculations simple and reports fast."},
      {type:"code",label:"Creating relationships",language:"sql",code:`In Power BI Desktop:
1. Click "Model" view (left sidebar, 3rd icon)
2. You'll see your tables as boxes
3. Drag the CustomerID from Sales table
   to the CustomerID in Customers table
   → A line appears connecting them!

Relationship settings (double-click the line):
• Cardinality: Many to One (Sales to Customers — recommended)
• Cross-filter direction: Single (recommended for most cases)

Best Practice — Star Schema:
        Customers
            |
Products — Sales — Dates
            |
         Regions

All dimension tables connect TO the Sales (fact) table.`},
      {type:"realworld",title:"🌍 Real World: Supermarket Chain",text:"A supermarket has: Products table (what they sell), Stores table (where), Customers table (who), Transactions table (what was bought). All four connected in a star schema in Power BI. One slicer for 'City' filters ALL charts — products, revenue, foot traffic — simultaneously."}
    ],quiz:[
      {q:"In a star schema, what is the 'fact' table?",opts:["The most colourful table","The table containing categories and descriptions","The central table with numeric data (transactions, sales, orders)","The largest table always"],ans:2,exp:"Fact tables contain measurable data — sales amounts, order quantities, transaction values. Dimension tables contain descriptive data."},
      {q:"What does a relationship in Power BI do?",opts:["Creates a chart","Allows filters from one table to apply to related tables","Merges two tables permanently","Sorts data"],ans:1,exp:"Relationships enable cross-filtering — selecting Mumbai in the Customers table automatically filters Sales and Products for Mumbai."},
      {q:"Many-to-One relationship means:",opts:["One customer can have many customer IDs","Many rows in Sales can link to one row in Customers","One sale can have many customers","Many products have one sale"],ans:1,exp:"Many transactions (Sales) belong to ONE customer (Customers). This is the most common relationship type."}
    ],defaultCode:`Model View setup:
1. Click Model icon (3rd on left sidebar)
2. See your tables as boxes
3. Drag CustomerID from Sales → CustomerID in Customers
4. Verify: Line shows "* to 1" (many sales to one customer)
5. Repeat for Products and Dates tables
6. Your star schema is ready!`},
    {id:5,title:"Building Visuals & Reports",description:"Create charts, tables, cards, and maps — and arrange them into a report page.",content:[
      {type:"concept",title:"🎨 Building Visuals is Drag-and-Drop",text:"In Power BI, building charts is simple:\n1. Click a visual type from the Visualizations panel\n2. Drag fields from Fields panel to the visual wells\n\nVisual types:\n📊 Bar/Column — compare categories\n📈 Line — trends over time\n🃏 Card — single big number (KPI)\n📋 Table — detailed data view\n🗺️ Map — geographic data\n🍩 Donut — parts of a whole\n💹 Matrix — like an Excel pivot table"},
      {type:"code",label:"Building your first visual",language:"sql",code:`Bar Chart — Sales by City:
1. Click Clustered Bar Chart icon (Visualizations)
2. Drag 'City' from Customers table → Axis well
3. Drag 'Total Amount' from Sales table → Values well
→ Bar chart appears!

KPI Card — Total Revenue:
1. Click Card icon
2. Drag 'Total Amount' → Fields well
→ Shows total revenue as big number

Line Chart — Monthly Trend:
1. Click Line Chart icon
2. Drag Date → Axis (set to Month hierarchy)
3. Drag Total Amount → Values
→ Monthly trend line appears

Format a visual:
Click visual → Format pane (paint roller icon)
→ Change colours, fonts, titles, borders`},
      {type:"realworld",title:"🌍 Real World: Blinkit Operations Dashboard",text:"Blinkit's operations team has a Power BI dashboard: Cards at top (orders today, avg delivery time, active riders), Line chart (hourly orders), Map (order density by area), Bar chart (top products). All built with drag-and-drop, no coding."}
    ],quiz:[
      {q:"To show one big total number (like total revenue), use:",opts:["Bar Chart","Line Chart","Card Visual","Table"],ans:2,exp:"Card visual displays a single aggregate value as a large, prominent number — perfect for KPIs."},
      {q:"How do you add a field to a visual in Power BI?",opts:["Type it in the formula bar","Drag from Fields panel to the visual's field wells","Right-click the visual → Add Field","Import from Excel"],ans:1,exp:"Drag and drop from the Fields panel on the right to the visual's field wells (Axis, Values, Legend etc.)."},
      {q:"Which visual is best for geographic data?",opts:["Bar Chart","Card","Matrix","Map Visual"],ans:3,exp:"Map visual plots data on a geographical map — perfect for sales by country, store locations, or delivery zones."}
    ],defaultCode:`Build Revenue by City Bar Chart:
1. Click Clustered Bar Chart in Visualizations
2. Drag City → Y-axis
3. Drag Sales Amount → X-axis
4. Sort by value: ... menu → Sort by → Sales Amount

Format it:
5. Click paint roller (Format)
6. Title → "Revenue by City Q1 2024"
7. Data colors → change to brand blue
8. Data labels → turn ON`},
    {id:6,title:"DAX — Basic Measures",description:"Write your first DAX formulas to create custom calculations in Power BI.",content:[
      {type:"concept",title:"📐 DAX = Excel Formulas for Power BI",text:"DAX (Data Analysis Expressions) is the formula language of Power BI. It looks similar to Excel formulas but works differently — it calculates in context (based on what filters are active).\n\nTwo types of DAX calculations:\n• Measures: dynamic calculations (recalculate when you filter). START HERE.\n• Calculated Columns: adds a new column to a table (calculated once on load)\n\nAlways create Measures first — they're more flexible and memory-efficient."},
      {type:"code",label:"Essential DAX measures",language:"sql",code:`Create a Measure:
→ Home → New Measure → type the formula

Basic aggregations:
Total Revenue = SUM(Sales[Amount])
Total Orders = COUNTROWS(Sales)
Avg Order Value = AVERAGE(Sales[Amount])
Max Sale = MAX(Sales[Amount])

Percentage:
Revenue % of Total =
DIVIDE(
    SUM(Sales[Amount]),
    CALCULATE(SUM(Sales[Amount]), ALL(Sales)),
    0
)
-- ALL() removes all filters to get grand total
-- DIVIDE() is safer than / (handles divide by zero)

Conditional measure:
High Value Orders =
CALCULATE(
    COUNTROWS(Sales),
    Sales[Amount] > 10000
)
-- CALCULATE changes the filter context`},
      {type:"realworld",title:"🌍 Real World: Sales Target Tracking",text:"A company's DAX measure: Achievement % = DIVIDE([Actual Revenue], [Target Revenue]). Add conditional formatting: green if >100%, yellow if 80-100%, red if <80%. Drag it to a Matrix by salesperson — instant target tracking dashboard for the whole sales team."}
    ],quiz:[
      {q:"What is a DAX Measure?",opts:["A new table","A column added to existing data","A dynamic calculation that recalculates based on filters","A type of chart"],ans:2,exp:"Measures recalculate dynamically based on the current filter context — month selected, city filtered, etc."},
      {q:"What does SUM(Sales[Amount]) do?",opts:["Counts rows in Sales","Finds max Amount","Adds all values in the Amount column of Sales table","Averages the Amount"],ans:2,exp:"SUM(TableName[ColumnName]) adds all values in that column, respecting any active filters."},
      {q:"Why use DIVIDE() instead of / in DAX?",opts:["DIVIDE is faster","DIVIDE handles divide-by-zero gracefully without errors","DIVIDE is more accurate","No reason, both are the same"],ans:1,exp:"DIVIDE(numerator, denominator, alternateResult) returns the alternate result (default 0) if denominator is 0, preventing errors."}
    ],defaultCode:`DAX Measures to create:

Total Revenue = SUM(Sales[Amount])

Total Orders = COUNTROWS(Sales)

Average Order = AVERAGE(Sales[Amount])

Profit Margin = DIVIDE([Total Profit],[Total Revenue],0)

YoY Growth =
DIVIDE(
    [Total Revenue] - [Last Year Revenue],
    [Last Year Revenue],
    0
)`},
    {id:7,title:"Filters & Slicers",description:"Add interactive filters so users can explore data themselves.",content:[
      {type:"concept",title:"🎛️ Slicers = Clickable Filters",text:"Slicers let report viewers filter data by clicking — no technical knowledge needed.\n\nTypes of slicers:\n• Dropdown: saves space, good for many options\n• List: shows all options at once\n• Between (date/number): range slider\n• Relative date: 'Last 7 days', 'This month'\n\nSlicers automatically filter ALL visuals on the page (unless you edit interactions)."},
      {type:"code",label:"Adding and configuring slicers",language:"sql",code:`Add a Slicer:
1. Click Slicer icon in Visualizations
2. Drag your field (City, Date, Category) → Field well
3. Choose style: Format → Slicer settings → Style
   Options: List / Dropdown / Tile / Between

Date Slicer for date range:
1. Drag Date field to Slicer
2. Format → Slicer settings → Style → Between
   → Shows a date range picker

Sync slicers across pages:
View → Sync Slicers → check pages to sync

Edit interactions (control what a slicer filters):
1. Click the Slicer
2. Format → Edit Interactions (appears in ribbon)
3. Click the filter or block icon on each visual
   → Filter icon: slicer affects this visual
   → None icon: slicer does NOT affect this visual`},
      {type:"realworld",title:"🌍 Real World: HR Analytics",text:"An HR dashboard has slicers for Department, Location, and Year. When the CHRO selects 'Engineering' and 'Bangalore', ALL charts update: headcount, attrition, salary distribution, tenure. One click, full picture. That's interactive analytics."}
    ],quiz:[
      {q:"What is a Slicer in Power BI?",opts:["A data cleaning tool","A visual filter that users click to filter the report","A type of chart","A DAX function"],ans:1,exp:"Slicers are visual filter controls. Users click options to instantly filter all charts on the page."},
      {q:"How do you prevent a slicer from filtering one specific chart?",opts:["Delete the chart","Format → Edit Interactions → click 'None' on that chart","Hide the chart","Lock the chart"],ans:1,exp:"Edit Interactions mode lets you control which visuals a slicer affects. Click 'None' on a visual to exempt it from filtering."},
      {q:"Which slicer type is best for a date range filter?",opts:["List","Dropdown","Between","Tile"],ans:2,exp:"'Between' style shows a date picker or number range slider — perfect for filtering a date range."}
    ],defaultCode:`Add slicers to your report:
1. Click Slicer icon (Visualizations panel)
2. Drag "City" to Field well → List of cities appears
3. Click a city → all charts filter!

For date range:
1. New slicer → drag "Date" to field
2. Format → Slicer settings → Style → Between
3. Now users pick a date range

Sync across 2 report pages:
View → Sync Slicers → check both page boxes`},
    {id:8,title:"Designing Professional Dashboards",description:"Layout, colour theory, and UX principles for dashboards that impress executives.",content:[
      {type:"concept",title:"🎨 Good Design = Faster Decisions",text:"A well-designed dashboard communicates instantly. A badly designed one confuses and frustrates.\n\nDesign Rules:\n1. Most important KPI = TOP LEFT (eyes start there)\n2. Use 2-3 colours max (brand colours)\n3. White space is not wasted space — it helps focus\n4. Consistent font size hierarchy\n5. Remove chart borders and unnecessary gridlines\n6. Group related visuals together\n7. Always add a title with the date/period\n8. Every number needs a unit (₹, %, units)"},
      {type:"code",label:"Professional formatting tips",language:"sql",code:`Canvas Background:
View → Themes → choose a theme
OR
Format → Wallpaper → custom colour

Remove chart clutter:
Format each visual → remove:
→ Visual border (off)
→ Background (off or very light grey)
→ Title background (off — let it breathe)

Typography:
→ Title: Bold, 14-16px
→ Axis labels: Regular, 10-11px
→ Data labels: Bold, 10px
→ Use one font throughout (Segoe UI is professional)

Colour scheme:
→ Primary: Your brand blue (e.g., #2563EB)
→ Accent: Teal or green for positive, red for negative
→ Background: White or very light grey (#F9FAFB)
→ Neutrals: Dark grey text (#1F2937)`},
      {type:"realworld",title:"🌍 Real World: Microsoft's Own Financial Dashboard",text:"Microsoft's finance team uses Power BI for all executive reporting. Their dashboards follow strict design guidelines: one theme, company blue, always show period comparisons. When Satya Nadella sees the Q4 review, he's looking at a Power BI dashboard."}
    ],quiz:[
      {q:"Where should the most important KPI be placed on a dashboard?",opts:["Bottom right (after all data)","Centre of the page","Top left (where eyes naturally start)","Doesn't matter"],ans:2,exp:"Eye-tracking research shows people start reading from top-left. Put your most critical metric there."},
      {q:"How many colours should a professional dashboard use?",opts:["1","2-3","5-6","As many as needed"],ans:1,exp:"2-3 colours: one primary (brand colour), one accent, one for negative/warning. More colours create confusion."},
      {q:"What is 'white space' in dashboard design?",opts:["White background colour","Blank, unoccupied areas in the layout","Missing data","Cells with no value"],ans:1,exp:"White space is intentional empty space around and between visuals. It helps the eye focus and prevents overwhelming the viewer."}
    ],defaultCode:`Dashboard Design Checklist:
✓ Canvas size: 1280 x 720 (16:9 for presentations)
✓ Background: White or #F9FAFB light grey
✓ Font: Segoe UI throughout
✓ Primary colour: Brand blue
✓ KPI Cards: Top row, most important left to right
✓ Main chart: Largest, top-centre
✓ Supporting charts: Below and to the sides
✓ Slicers: Top right corner
✓ Title + Period: Top left with report date`},
    {id:9,title:"Publishing & Sharing Reports",description:"Publish your report online and share with teammates — no email attachments needed.",content:[
      {type:"concept",title:"☁️ Power BI Service — Your Reports Online",text:"After building your report in Power BI Desktop, you publish it to Power BI Service (app.powerbi.com) — a website where others can view it in their browser.\n\nNo software installation needed for viewers!\nJust a browser and a Microsoft account (free tier available).\n\nWhat you can do in Service:\n• Share reports with specific people\n• Set automatic data refresh schedules\n• Create dashboards by pinning visuals\n• Set alerts (email when a value crosses a threshold)\n• View on mobile with Power BI app"},
      {type:"code",label:"Publish and share workflow",language:"sql",code:`Publish from Desktop:
1. Home → Publish
2. Sign in with Microsoft account
3. Choose workspace (or My Workspace for personal)
4. Click Publish → wait for upload
5. "Success! Open report in Power BI?" → Yes

Share in Power BI Service:
1. Open your report on app.powerbi.com
2. Click Share (top right)
3. Enter colleague's email address
4. Choose permissions (View / Edit)
5. Click Send — they get an email with link

Schedule Data Refresh:
1. Go to your Dataset in Service
2. Settings → Scheduled Refresh
3. Set time: Daily at 8am
4. Set credentials to your data source
→ Dashboard updates automatically every day at 8am!`},
      {type:"realworld",title:"🌍 Real World: Regional Sales Teams",text:"A national FMCG company has 12 regional managers across India. One Power BI report is published once, shared with all 12. Each manager sees the same report but filters to their region. No 12 different Excel files. No email chains. One live dashboard for everyone."}
    ],quiz:[
      {q:"Where do you publish a Power BI report?",opts:["Save as PDF","Upload to SharePoint","Publish from Power BI Desktop to Power BI Service","Email the .pbix file"],ans:2,exp:"Home → Publish in Desktop sends your report to Power BI Service (app.powerbi.com) where others can view it online."},
      {q:"What is a scheduled refresh?",opts:["Manually pressing refresh every day","Automatic data update on a set schedule (e.g., every day at 8am)","Refreshing the page in browser","Republishing the report"],ans:1,exp:"Scheduled refresh automatically reconnects to your data source and updates the dataset on a schedule — no manual action needed."},
      {q:"To share a report, a viewer needs:",opts:["Power BI Desktop installed","A Power BI Pro licence (or the report shared by Pro user) and a browser","The original .pbix file","Admin access to the company server"],ans:1,exp:"Viewers need a browser and either a Power BI Pro licence or the report must be in a Premium workspace. Desktop not required for viewing."}
    ],defaultCode:`Sharing workflow:
1. Desktop → Home → Publish → My Workspace → OK
2. Go to app.powerbi.com
3. Find your report in My Workspace
4. Click Share → enter email → Send

Embed in PowerPoint:
Insert → Online Pictures → paste Power BI URL
OR
Power BI Desktop → File → Export → PDF/PowerPoint`},
    {id:10,title:"Power BI Project — Business Dashboard",description:"Build a complete, multi-page business intelligence dashboard from scratch.",content:[
      {type:"concept",title:"🚀 Final Project: Complete Business Dashboard",text:"Build a 3-page Power BI report:\n\nPage 1 — Executive Summary\n• 4 KPI Cards (Revenue, Orders, Avg Order, Growth%)\n• Revenue by City (Bar Chart)\n• Monthly Trend (Line Chart)\n• Slicers: Year, Quarter\n\nPage 2 — Product Analysis\n• Revenue by Category (Donut Chart)\n• Top 10 Products (Table with conditional formatting)\n• Price vs Quantity Scatter\n\nPage 3 — Customer Analysis\n• Customer count by city (Map)\n• New vs Returning customers (Stacked Bar)\n• Customer Lifetime Value top 20 (Table)"},
      {type:"code",label:"Project build steps",language:"sql",code:`STEP 1: Get Data
→ Excel file with 4 sheets: Sales, Customers, Products, Dates

STEP 2: Power Query Cleaning
→ Remove nulls and duplicates
→ Fix date formats
→ Rename columns to friendly names

STEP 3: Data Model (Star Schema)
→ Sales (fact) → connected to Customers, Products, Dates

STEP 4: DAX Measures
Total Revenue = SUM(Sales[Amount])
Total Orders = COUNTROWS(Sales)
Revenue Growth =
  DIVIDE([Total Revenue] - [Last Year Revenue],
         [Last Year Revenue], 0)
Avg Order Value = AVERAGE(Sales[Amount])

STEP 5: Page 1 - Executive Summary
→ 4 Cards, 2 Charts, Slicers

STEP 6: Page 2 - Products
→ Donut, Table, Scatter

STEP 7: Page 3 - Customers
→ Map, Stacked Bar, Table

STEP 8: Format & Design
→ Consistent theme, titles, colours

STEP 9: Publish to Service and share!`},
      {type:"success",title:"🎉 Power BI Course Complete!",text:"You can now:\n✅ Connect Power BI to any data source\n✅ Clean and transform data in Power Query\n✅ Build a star schema data model\n✅ Create visualisations with drag-and-drop\n✅ Write basic DAX measures\n✅ Add interactive slicers\n✅ Design professional dashboards\n✅ Publish and share online\n\nPower BI is one of the most in-demand skills in India right now. Add this to your LinkedIn and resume immediately!"}
    ],quiz:[
      {q:"What is a star schema in Power BI?",opts:["A chart shaped like a star","One central fact table connected to multiple dimension tables","Five tables connected in a circle","A type of visual"],ans:1,exp:"Star schema: one central Fact table (Sales) surrounded by Dimension tables (Customers, Products, Dates). Best practice for Power BI models."},
      {q:"For a 3-page report, which page should have the executive summary?",opts:["Page 3 (last)","Page 2 (middle)","Page 1 (first)","Any page, doesn't matter"],ans:2,exp:"Page 1 = Executive Summary with top KPIs. Executives open and see the key numbers first, then drill into details on later pages."},
      {q:"After publishing, a colleague says the data is outdated. What do you set up?",opts:["Republish every day manually","Scheduled Refresh in Power BI Service","Send them the Excel file","Delete and rebuild daily"],ans:1,exp:"Scheduled Refresh in Power BI Service automatically updates data from the source on your set schedule — daily, hourly, etc."}
    ],defaultCode:`Final Project DAX Measures:

Total Revenue = SUM(Sales[Amount])

Total Orders = COUNTROWS(Sales)

Avg Order Value = AVERAGE(Sales[Amount])

Revenue Growth % =
VAR CurrentRevenue = [Total Revenue]
VAR PrevRevenue = CALCULATE([Total Revenue],
    DATEADD('Date'[Date], -1, YEAR))
RETURN
DIVIDE(CurrentRevenue - PrevRevenue, PrevRevenue, 0)`}
  ]
};

// ─── TABLEAU COURSE ──────────────────────────────────────────────────────────
export const tableauCourse = {
  id:"tableau", title:"Tableau Data Visualisation", subtitle:"Create stunning interactive charts with drag-and-drop — no coding", level:"Intermediate", color:"#1f77b4",
  modules:[
    {id:1,title:"Introduction to Tableau",description:"What Tableau is, why it's used, and how to get started.",content:[
      {type:"concept",title:"📊 Tableau = The Best Visualisation Tool",text:"Tableau is the world's leading data visualisation tool. Used by 90,000+ companies including Amazon, Netflix, Airbnb, and the WHO.\n\nTableau Public: FREE. Build and share visuals publicly.\nTableau Desktop: Paid. For professional/private work.\nTableau Server/Online: Share with your company.\n\nDownload Tableau Public free from public.tableau.com — this is all you need to learn."},
      {type:"code",label:"Tableau workspace overview",language:"sql",code:`Left Panel — Data pane:
• Dimensions (blue pills): Category data — City, Name, Date
• Measures (green pills): Number data — Sales, Quantity, Revenue

Centre — The View (canvas where you build visuals)

Top — Rows & Columns shelves:
• Drag Dimensions/Measures here to build the chart

Right — Show Me:
• Click to see recommended chart types for your fields

Marks Card (centre-left):
• Control Color, Size, Label, Tooltip of your visual

Key Actions:
• Drag field to Rows/Columns → builds chart
• Double-click a measure → adds it to view
• Ctrl+Z → Undo
• Right-click a field → many options`},
      {type:"realworld",title:"🌍 Real World: COVID Dashboard by WHO",text:"The WHO's COVID-19 global dashboard was built in Tableau. Those maps showing cases per country, the line charts showing daily deaths — all Tableau. It was viewed 100 million times. Built by 3 analysts in 2 weeks."}
    ],quiz:[
      {q:"What are 'Dimensions' in Tableau?",opts:["Numeric data like sales and revenue","Categorical data like city, name, product","Calculated fields only","Filters"],ans:1,exp:"Dimensions (blue pills) contain categorical data — text, dates, IDs. They create headers and labels in your view."},
      {q:"What is Tableau Public?",opts:["A paid enterprise version","A free version for learning (charts shared publicly online)","A mobile app","A database"],ans:1,exp:"Tableau Public is completely free. You build and publish charts publicly on the Tableau Public website."},
      {q:"What does the 'Marks Card' control?",opts:["The data source","Filters","The colour, size, label, and tooltip of your visualisation","The rows and columns"],ans:2,exp:"The Marks Card controls the visual appearance — colour, size, shape, label, detail, and tooltip of marks in your view."}
    ],defaultCode:`Getting started in Tableau:
1. Download Tableau Public (free) from public.tableau.com
2. Open Tableau → Connect → Excel (choose your file)
3. Drag sheet into the canvas (data source area)
4. Click "Sheet 1" tab at bottom
5. Drag "City" to Columns shelf
6. Drag "Sales" to Rows shelf
→ Bar chart appears automatically!`},
    {id:2,title:"Connecting Data & First Charts",description:"Load your data and build your first bar, line, and pie charts.",content:[
      {type:"concept",title:"🔌 Connecting to Your Data",text:"Tableau connects to the same sources as Power BI:\n• Excel and CSV (most common for learning)\n• SQL databases (MySQL, SQL Server, PostgreSQL)\n• Google Sheets, Salesforce, web data\n• Text files\n\nFor learning: use Excel or CSV files. Tableau reads them instantly, no setup needed."},
      {type:"code",label:"Building first charts",language:"sql",code:`BAR CHART — Sales by Category:
1. Drag "Category" → Columns shelf
2. Drag "Sales" → Rows shelf
→ Vertical bars appear

HORIZONTAL BAR CHART:
→ Click Swap (↕ button in toolbar) to flip rows/columns

LINE CHART — Trend over Time:
1. Drag "Order Date" → Columns (Tableau groups by Year)
2. Drag "Sales" → Rows
3. Right-click date → select Month or Quarter
→ Line chart of monthly trend

PIE CHART:
1. Drag "Category" → Color on Marks card
2. Drag "Sales" → Angle on Marks card
3. In Marks dropdown → select Pie
→ Pie chart appears

SHOW ME (automatic chart suggestion):
Select fields with Ctrl → click Show Me
→ Tableau shows all valid chart types for those fields`},
      {type:"tip",title:"💡 Double-click is Magic",text:"Double-clicking a measure immediately adds it to the view. Double-clicking a dimension creates a text table. Tableau is designed for fast exploration — try double-clicking different combinations!"}
    ],quiz:[
      {q:"How do you create a bar chart in Tableau?",opts:["Insert → Bar Chart","Drag Dimension to Columns, Measure to Rows","Click bar chart button","Format → Chart Type → Bar"],ans:1,exp:"Drag a categorical Dimension to Columns and a numeric Measure to Rows. Tableau automatically creates a bar chart."},
      {q:"To convert a bar chart to horizontal, you:",opts:["Right-click → Rotate","Click the Swap Rows/Columns button (↕)","Drag bars sideways","Format → Orientation → Horizontal"],ans:1,exp:"The Swap button (↕) in the toolbar swaps Rows and Columns fields, turning vertical bars horizontal."},
      {q:"What is 'Show Me' in Tableau?",opts:["Help documentation","A panel showing recommended chart types for selected fields","A tutorial","A filter option"],ans:1,exp:"Show Me panel suggests appropriate chart types based on which fields you've selected (Ctrl+click multiple fields)."}
    ],defaultCode:`First chart steps:
1. Connect → Excel → choose your file
2. Sheet 1 tab → drag table into canvas
3. Click Sheet 1 at bottom (workspace)
4. Drag "Region" to Columns
5. Drag "Sales" to Rows
6. Sort: click sort descending icon on axis
7. Add labels: Marks card → Label → Show mark labels`},
    {id:3,title:"Calculations & Calculated Fields",description:"Create new metrics and custom formulas — like Excel formulas but for visualisations.",content:[
      {type:"concept",title:"🧮 Calculated Fields = Custom Metrics",text:"Tableau's calculated fields create new measures from existing data.\n\nExamples:\n• Profit Margin = Profit / Sales\n• Discount Amount = Sales * Discount\n• Days Since Order = TODAY() - Order Date\n• Customer Segment = IF Sales > 10000 THEN 'High Value' ELSE 'Standard' END\n\nCreate: Analysis menu → Create Calculated Field → name it → write formula"},
      {type:"code",label:"Tableau calculation examples",language:"sql",code:`Profit Margin (ratio):
[Profit] / [Sales]

Percentage of total:
SUM([Sales]) / TOTAL(SUM([Sales]))

IF condition:
IF [Sales] > 10000 THEN "Premium"
ELSEIF [Sales] > 5000 THEN "Standard"
ELSE "Low"
END

Date calculation:
DATEDIFF('day', [Order Date], [Ship Date])
→ Days taken to ship

String combination:
[First Name] + " " + [Last Name]

FIXED Level of Detail (LOD):
{ FIXED [Region] : SUM([Sales]) }
→ Total sales per region, regardless of other filters`},
      {type:"realworld",title:"🌍 Real World: E-commerce Conversion Rate",text:"An e-commerce analytics team creates: Conversion Rate = [Orders] / [Website Visits] as a calculated field. They drag it onto the view and immediately see which product categories have the best conversion. One formula, instant insight."}
    ],quiz:[
      {q:"How do you create a calculated field in Tableau?",opts:["Right-click any field → Create","Analysis → Create Calculated Field","Insert → Formula","Double-click the canvas"],ans:1,exp:"Analysis menu → Create Calculated Field → give it a name → write the formula → OK. It appears in the Data pane."},
      {q:"The formula for profit margin in Tableau is:",opts:["Profit MINUS Sales","[Profit] / [Sales]","DIVIDE(Profit, Sales)","SUM(Profit)/SUM(Sales)"],ans:1,exp:"[Profit] / [Sales] gives the profit margin ratio. Multiply by 100 for percentage: [Profit]/[Sales]*100."},
      {q:"What is a LOD (Level of Detail) expression?",opts:["A type of chart","A formula that calculates at a specific granularity regardless of view filters","A colour setting","A date filter"],ans:1,exp:"LOD expressions (FIXED, INCLUDE, EXCLUDE) control what level data is aggregated at, independent of what's shown in the view."}
    ],defaultCode:`Create these calculated fields (Analysis → Create Calculated Field):

1. Profit Margin:
[Profit] / [Sales]

2. Order Category:
IF [Sales] > 50000 THEN "Large"
ELSEIF [Sales] > 10000 THEN "Medium"
ELSE "Small"
END

3. Days to Ship:
DATEDIFF('day', [Order Date], [Ship Date])`},
    {id:4,title:"Filters & Parameters",description:"Add interactive filters so viewers can explore data on their own.",content:[
      {type:"concept",title:"🎛️ Filters in Tableau",text:"Three types of filters:\n\n1. QUICK FILTERS (most common): Right-click dimension → Show Filter → clickable list/dropdown appears on the right\n\n2. CONTEXT FILTERS: Right-click filter → Add to Context → runs first, other filters use its result\n\n3. PARAMETERS: User-controlled variable — like a slider or dropdown that changes a calculation\n\nFilters in Tableau are very powerful — you can filter at dimension, measure, or date level, and control which sheets each filter affects."},
      {type:"code",label:"Adding filters",language:"sql",code:`Quick Filter (simple):
1. Drag field to Filters shelf
2. Choose filter options → OK
3. Right-click field in Filters shelf → Show Filter
→ Filter control appears on right side of view

Date Range Filter:
1. Drag Order Date → Filters shelf
2. Choose "Range of Dates" → set start and end
3. Right-click → Show Filter → shows date slider

Filter All Worksheets (Global Filter):
Right-click filter in Filters shelf
→ Apply to Worksheets → All Using This Data Source
→ Filter now controls ALL sheets in the workbook

Parameter (like a user-controlled variable):
1. Right-click any field → Create Parameter
2. Set data type (integer, string, float)
3. Set allowable values (list or range)
4. Create calculated field using the parameter
5. Show Parameter control → user sees a slider/dropdown`},
      {type:"realworld",title:"🌍 Real World: Financial Scenario Modelling",text:"A CFO wants to see: 'If we grow 10%, 15%, or 20%, what's our revenue?' A Tableau parameter lets them move a slider for growth rate. The projected revenue chart updates instantly. Interactive scenario planning without rebuilding charts."}
    ],quiz:[
      {q:"How do you show a filter control on the right side of a Tableau view?",opts:["Format → Show Filter","View → Filters","Right-click field in Filters shelf → Show Filter","Insert → Filter Control"],ans:2,exp:"Right-click the field in the Filters shelf → Show Filter to display an interactive filter control alongside your chart."},
      {q:"A Context Filter does what?",opts:["Filters faster","Runs before all other filters, making others filter within its result","Filters all sheets globally","Filters by date only"],ans:1,exp:"Context filters run first. All other filters then apply within the context filter's result — like a two-stage filter."},
      {q:"What is a Tableau Parameter?",opts:["A type of chart","A database connection","A user-controlled variable that can be used in calculations","A filter for numbers only"],ans:2,exp:"Parameters are user-controlled inputs (sliders, dropdowns, text boxes) whose values can be used in calculated fields, filters, and reference lines."}
    ],defaultCode:`Add a Category filter:
1. Drag "Category" to Filters shelf
2. Select which categories to include → OK
3. Right-click "Category" in Filters shelf → Show Filter
4. Filter list appears → viewers click to filter

Global filter for all sheets:
1. Right-click filter → Apply to Worksheets
2. → All Using This Data Source`},
    {id:5,title:"Dashboards in Tableau",description:"Combine multiple charts onto one dashboard page with interactive filters.",content:[
      {type:"concept",title:"🖥️ Tableau Dashboard = Multiple Charts, One Screen",text:"A Dashboard in Tableau combines multiple Sheet visualisations on one canvas.\n\nClick the Dashboard icon at the bottom (looks like a grid) to create one.\n\nDashboard Actions make charts interactive — clicking a bar in one chart automatically filters all other charts. This is Tableau's superpower."},
      {type:"code",label:"Building a dashboard",language:"sql",code:`Create Dashboard:
1. Dashboard menu → New Dashboard
   OR click + Dashboard tab at bottom

2. Set Canvas Size:
   Dashboard → Size → Fixed: 1200 x 800
   (or Automatic for responsive)

3. Add Sheets:
   Left panel → Sheets section → drag sheets onto canvas

4. Add Filters:
   Drag a sheet containing a slicer
   OR right-click a chart → Filters → choose field

5. Add Actions (POWERFUL — makes charts interactive):
   Dashboard → Actions → Add Action → Filter
   Source: Sheet 1 (clicking here...)
   Target: Sheet 2, Sheet 3 (filters these)
   Run action on: Select

Now when you click a bar → all other charts filter!

6. Layout:
   Use Tiled layout (snaps to grid) for precise alignment
   Use Floating for overlapping elements

7. Add Text & Images:
   Objects panel (left) → Text / Image → drag to dashboard`},
      {type:"realworld",title:"🌍 Real World: Airbnb Host Analytics",text:"Airbnb's internal host analytics dashboard (built in Tableau) has: a map of listings, bar chart of reviews by property type, line chart of occupancy rate, and a revenue calendar. Click any city on the map → all other charts filter to that city instantly. That's Dashboard Actions."}
    ],quiz:[
      {q:"How do you create a new Dashboard in Tableau?",opts:["File → New Dashboard","Dashboard menu → New Dashboard","Insert → Dashboard","Right-click sheet tab → Add Dashboard"],ans:1,exp:"Dashboard menu → New Dashboard creates a new blank dashboard. Or click the grid icon next to the sheet tabs at the bottom."},
      {q:"What are Dashboard Actions?",opts:["Animations between charts","Interactions that let clicking one visual filter other visuals","Keyboard shortcuts","Data loading options"],ans:1,exp:"Dashboard Actions (Filter, Highlight, URL) create interactivity — clicking a mark in one chart filters or highlights marks in other charts."},
      {q:"'Tiled' layout in a Tableau dashboard means:",opts:["Charts arranged in a tile pattern","Charts snap to a grid and don't overlap","Charts can float anywhere and overlap","Charts are equal size"],ans:1,exp:"Tiled layout snaps charts to a grid — they fill the space precisely without overlapping. Floating allows free placement but charts can overlap."}
    ],defaultCode:`Dashboard build order:
1. Create 3 sheets first:
   - Sheet 1: Bar chart (Sales by Region)
   - Sheet 2: Line chart (Monthly Trend)
   - Sheet 3: Map (Sales by City)

2. Dashboard → New Dashboard
3. Drag all 3 sheets onto canvas
4. Arrange: Map large on left, Bar top-right, Line bottom-right

5. Add Action:
   Dashboard → Actions → Add → Filter
   Source: All Sheets
   Target: All Sheets
   Run on: Select
→ Now clicking any chart filters all others!`},
    {id:6,title:"Maps & Geographic Analysis",description:"Plot data on maps to analyse geographic patterns and regional performance.",content:[
      {type:"concept",title:"🗺️ Maps in Tableau — No Setup Needed",text:"Tableau automatically recognises geographic fields: Country, State, City, Zip Code, Latitude, Longitude.\n\nDouble-click any geographic field → Tableau instantly creates a map!\n\nTwo types:\n• Symbol Map: circles on a map (size = value). Good for cities.\n• Filled Map (Choropleth): entire regions coloured by value (like election maps). Good for countries/states."},
      {type:"code",label:"Creating maps",language:"sql",code:`Symbol Map (circles sized by value):
1. Double-click "City" (geographic field) → map appears!
2. Drag "Sales" → Size on Marks card
   → Circles sized by sales amount
3. Drag "Category" → Color on Marks card
   → Circles coloured by category

Filled Map (regions coloured):
1. Drag "State" → Detail on Marks card
2. Marks dropdown → Filled Map
3. Drag "Sales" → Color on Marks card
→ States coloured by sales (light=low, dark=high)

Dual Layer Map (combine two layers):
Map menu → Map Layers → add terrain, streets, labels

Geographic Hierarchy (zoom in/out):
Country → State → City → Zip Code
Click + on the geographic pill to drill down`},
      {type:"realworld",title:"🌍 Real World: Zomato Restaurant Coverage",text:"Zomato analyses which cities and neighbourhoods have low restaurant coverage. Their Tableau map shows dot density by area — large empty areas = opportunity to expand. Business decisions about which city to launch next are made from these maps."}
    ],quiz:[
      {q:"How does Tableau know a field is geographic?",opts:["You manually mark it","It recognises field names like City, State, Country, Latitude","You import a special map file","You connect to a mapping service"],ans:1,exp:"Tableau automatically detects geographic roles from field names and data (City, State, Country, Zip Code). You can also manually assign geography via right-click → Geographic Role."},
      {q:"What is a Filled Map (Choropleth)?",opts:["A map with symbols of different sizes","An entire region coloured based on a value","A map with roads and streets","A map showing 3D buildings"],ans:1,exp:"Filled maps colour entire geographic regions (countries, states) based on a value — like election result maps or sales by state."},
      {q:"What does dragging a measure to 'Size' on the Marks card do on a symbol map?",opts:["Changes the colour of circles","Makes all circles the same size","Makes the circle size proportional to the measure value","Removes circles from the map"],ans:2,exp:"Size on Marks card controls the physical size of marks. On a map, circles are bigger where the value is higher — immediately showing which areas are strongest."}
    ],defaultCode:`Build a Sales by State Map:
1. Double-click "State" → India map appears with dots
2. Marks dropdown → change to Filled Map
3. Drag "Sales" to Color marks card
   → States fill with colour (light=low, dark=high)
4. Format Color → Edit Colors → choose Green-Blue gradient
5. Add labels: Drag "State" to Label marks card`},
    {id:7,title:"Table Calculations",description:"Calculate running totals, percent of total, moving averages — without writing formulas.",content:[
      {type:"concept",title:"⚡ Table Calculations — One Right-Click",text:"Table Calculations are special calculations that work on the results already in your view — no new formula needed.\n\nMost common:\n• Running Total: cumulative sum (₹10, ₹25, ₹45...)\n• Percent of Total: each bar as % of grand total\n• Rank: rank each item (1st, 2nd, 3rd...)\n• Difference: change from previous row\n• Moving Average: smoothed trend\n\nAccess: Right-click any measure in the view → Quick Table Calculation"},
      {type:"code",label:"Using quick table calculations",language:"sql",code:`Running Total:
1. Build bar chart (Month vs Sales)
2. Right-click Sales pill on Rows shelf
3. Quick Table Calculation → Running Total
→ Each bar now shows cumulative total

Percent of Total:
1. Build bar chart (Category vs Sales)
2. Right-click Sales → Quick Table Calculation → Percent of Total
→ Each bar shows its % of grand total (should sum to 100%)

Rank:
1. Build table: Salesperson | Sales
2. Drag Sales again to view (duplicate)
3. Right-click 2nd Sales → Quick Table Calculation → Rank
→ Shows each salesperson's rank

Moving Average (smoothes out spikes):
1. Build line chart (Month vs Sales)
2. Right-click Sales → Quick Table Calculation → Moving Average
→ Smoother line showing the underlying trend`},
      {type:"realworld",title:"🌍 Real World: Startup Revenue Analysis",text:"A startup investor looks at monthly revenue with Running Total to see: when did the company cross ₹1 crore total? The running total line on a chart shows this crossing point visually — more powerful than just reading a table of numbers."}
    ],quiz:[
      {q:"How do you apply a Table Calculation in Tableau?",opts:["Analysis → Table Calculation","Right-click measure in the view → Quick Table Calculation","Insert → Calculation → Table","Format → Calculate"],ans:1,exp:"Right-click any measure pill in the Rows/Columns shelf or on the Marks card → Quick Table Calculation → choose type."},
      {q:"'Percent of Total' table calculation shows:",opts:["Each value as a percentage of itself","Each value as a percentage of the maximum","Each value as a percentage of the total across all rows","Nothing — it's the same as normal percentage"],ans:2,exp:"Percent of Total divides each value by the grand total and multiplies by 100. All values in the view should sum to 100%."},
      {q:"When would you use Moving Average?",opts:["To rank items","To smooth out short-term fluctuations and see the underlying trend","To find the total","To compare to previous period"],ans:1,exp:"Moving Average averages the last N periods to smooth out spikes and show the true underlying trend — used widely in stock price and sales trend analysis."}
    ],defaultCode:`Add Running Total to monthly sales:
1. Build: Month on Columns, SUM(Sales) on Rows → Line chart
2. Right-click the Sales pill on Rows
3. Quick Table Calculation → Running Total
4. Now your line shows cumulative total

Combine original + running total:
Ctrl+drag Sales pill to duplicate it
Right-click copy → Quick Table Calc → Running Total
→ Two lines: monthly + cumulative`},
    {id:8,title:"Advanced Chart Types",description:"Waterfall charts, bullet charts, scatter plots with trend lines, and box plots.",content:[
      {type:"concept",title:"📊 Beyond Basic Charts",text:"Advanced charts communicate complex analysis simply:\n\n• Scatter Plot: relationship between two metrics (does price affect sales?)\n• Waterfall Chart: how a total is built up or broken down (P&L waterfall)\n• Bullet Chart: actual vs target in compact form\n• Box Plot: distribution and outliers\n• Heat Map: two dimensions with colour intensity\n• Gantt Chart: project timeline\n\nAll built with drag-and-drop — just different field arrangements."},
      {type:"code",label:"Building a scatter plot with trend line",language:"sql",code:`Scatter Plot — Discount vs Profit:
1. Drag "Discount" → Columns
2. Drag "Profit" → Rows
3. Drag "Customer Name" → Detail on Marks
   (one dot per customer)
4. Drag "Category" → Color on Marks
   (dots coloured by category)

Add Trend Line:
Analytics pane (left panel, click Analytics tab)
→ Drag "Trend Line" onto the plot
→ Choose Linear → Tableau draws best-fit line

Heat Map:
1. Drag "Category" → Columns
2. Drag "Region" → Rows
3. Drag "Sales" → Color on Marks
4. Marks dropdown → Square
→ Grid of coloured squares (dark=high sales)

Box Plot (distribution):
1. Drag "Category" → Columns
2. Drag "Sales" → Rows
3. Marks → Circle (for individual dots)
4. Analytics pane → Box Plot → drag to view`},
      {type:"realworld",title:"🌍 Real World: Pharma Sales Analysis",text:"A pharma company uses scatter plots to analyse: X axis = sales rep visits to doctors, Y axis = prescriptions generated. Each dot is one doctor. Trend line shows if more visits = more prescriptions. Outliers (visited often but low prescriptions) are immediately visible."}
    ],quiz:[
      {q:"What does a Scatter Plot show?",opts:["Trend over time","Comparison of categories","Relationship or correlation between two numeric measures","Parts of a whole"],ans:2,exp:"Scatter plots show the relationship between two measures — does one increase when the other does? Each dot represents one record."},
      {q:"Where do you add a Trend Line in Tableau?",opts:["Format menu","Analytics pane → drag Trend Line onto view","Right-click → Add Trend","Insert → Statistical → Trend"],ans:1,exp:"Switch to the Analytics pane (tab next to Data pane) and drag 'Trend Line' onto your scatter plot. Tableau calculates the best-fit line."},
      {q:"A Heat Map uses which visual element to show values?",opts:["Bar height","Circle size","Colour intensity","Line thickness"],ans:2,exp:"Heat maps use colour intensity to represent values — darker = higher. Great for spotting patterns across two categorical dimensions."}
    ],defaultCode:`Heat Map — Region vs Category Sales:
1. Drag "Category" to Columns
2. Drag "Region" to Rows
3. Drag "Sales" to Color marks card
4. Marks dropdown → Square
5. Adjust: Format → Color → Edit Colors → Blue gradient

Box Plot:
1. Drag "Category" to Columns
2. Drag "Profit" to Rows
3. Analytics pane → Box Plot → drag to view`},
    {id:9,title:"Story Points & Presentation",description:"Build a data story to present findings to non-technical stakeholders.",content:[
      {type:"concept",title:"📖 Story Points = Your Data Presentation",text:"Tableau Stories let you create a slide-by-slide narrative using your dashboards and sheets — like PowerPoint, but the charts are live and interactive.\n\nEach 'Story Point' (slide) can:\n• Show a different sheet or dashboard\n• Have a caption/annotation\n• Be filtered differently from other points\n\nThis is how you present to a CEO: 'Here's the problem, here's what the data shows, here's the recommendation' — all visual, all interactive."},
      {type:"code",label:"Creating a Story",language:"sql",code:`Create Story:
1. Story menu → New Story
   OR click + Story tab at bottom

2. Left panel shows your Sheets and Dashboards
   Drag them onto each Story Point

3. Add Caption:
   Click "Add a caption" → type your narrative text
   e.g., "Revenue grew 40% YoY but margins declined"

4. Add New Story Point:
   Click the + at top to add another slide
   Drag a different sheet or filter differently

Story Structure Example:
Point 1: "Our overall revenue is strong" → Revenue dashboard
Point 2: "But we have 3 problem regions" → Map filtered to red regions
Point 3: "Electronics category is the main driver" → Category breakdown
Point 4: "Recommendation: Invest in South India" → South region detail

5. Present:
   Story menu → Present
   → Full screen presentation mode`},
      {type:"realworld",title:"🌍 Real World: Consulting Firm Client Presentation",text:"McKinsey consultants use Tableau Stories to present findings to clients. Each story point builds the narrative: industry benchmark → your performance → gap → root cause → recommendation. Interactive charts mean clients can ask 'what about just Mumbai?' and the consultant filters live."}
    ],quiz:[
      {q:"What is a Tableau Story?",opts:["A text document with charts","A sequence of views that build a data narrative (like PowerPoint but interactive)","A type of database","A Tableau subscription plan"],ans:1,exp:"Stories arrange sheets and dashboards in a sequence with captions to create a guided, interactive data narrative."},
      {q:"What is a Story Point?",opts:["A score in Tableau","One slide/screen in a Tableau Story","A calculated field","A type of mark"],ans:1,exp:"Each Story Point is one slide in your Story. It shows a sheet or dashboard, optionally with a caption and specific filter state."},
      {q:"In a business context, what is a data story?",opts:["A fictional story about data","A narrative that uses data to explain a situation, insight, and recommendation","A database of stories","A type of Tableau chart"],ans:1,exp:"A data story has: context (what's happening), conflict (what's the problem or opportunity), and resolution (what should we do). Each part backed by data." }
    ],defaultCode:`Story structure for sales analysis:
Story Point 1 caption: "Revenue is growing — but is it sustainable?"
→ Show: Executive Dashboard

Story Point 2 caption: "3 regions are dragging down overall growth"
→ Show: Map Dashboard, filtered to underperforming regions

Story Point 3 caption: "Electronics returns are the core problem"
→ Show: Category Analysis, filtered to Electronics + Returns

Story Point 4 caption: "Recommendation: 60-day return policy"
→ Show: Impact analysis chart`},
    {id:10,title:"Tableau Project — Complete Dashboard",description:"Build a complete multi-chart dashboard and publish to Tableau Public.",content:[
      {type:"concept",title:"🚀 Final Project: Sales & Operations Dashboard",text:"Build a complete Tableau dashboard and publish to Tableau Public (free).\n\nYour dashboard will have:\n• KPI Text Table (Revenue, Orders, Avg Sale, Returns)\n• Revenue by Region (Bar Chart)\n• Monthly Trend (Line Chart)\n• Sales by Category (Treemap)\n• Geographic Map (Filled Map by State)\n• Interactive Filters (Region, Date Range, Category)\n\nAll on ONE dashboard with full interactivity."},
      {type:"code",label:"Full project workflow",language:"sql",code:`STEP 1: Connect Data
→ Excel file with Sales, Returns, Customers tables
→ Merge: Data → Edit Relationships

STEP 2: Build 5 Sheets
Sheet 1 (KPIs): Text table with SUM Sales, COUNT Orders
Sheet 2 (Region): Horizontal bar, sorted by Revenue DESC
Sheet 3 (Trend): Line chart, Month on Columns, Sales on Rows
Sheet 4 (Category): Treemap (Marks → Square, Category on Color, Sales on Size+Label)
Sheet 5 (Map): Filled Map, State on Detail, Sales on Color

STEP 3: Build Dashboard
New Dashboard → 1200x800
Drag all 5 sheets onto canvas
Arrange: KPIs top, Map left, Bar top-right, Line bottom-right

STEP 4: Add Interactivity
Dashboard Actions → Filter (Source: All, Target: All)
Add Slicer: Drag Region sheet as filter
Date range: Show filter on Date field

STEP 5: Publish
Server → Tableau Public → Save to Tableau Public
→ Gets a public URL to share!`},
      {type:"success",title:"🎉 Tableau Course Complete!",text:"You can now:\n✅ Navigate Tableau and connect to data\n✅ Build bar, line, pie, scatter, and map charts\n✅ Create calculated fields and LODs\n✅ Add filters, slicers, and parameters\n✅ Build interactive dashboards with Actions\n✅ Create geographic maps\n✅ Use table calculations (running total, % of total)\n✅ Build Story Points for presentations\n✅ Publish to Tableau Public\n\nTableau is the most premium data visualisation skill. Add 'Tableau' to your LinkedIn — it gets attention from recruiters instantly!"}
    ],quiz:[
      {q:"What is a Treemap chart?",opts:["A chart about trees","Rectangles sized and coloured by value — great for hierarchical data","A type of geographic map","A waterfall chart"],ans:1,exp:"Treemap uses nested rectangles sized by one measure and coloured by another — great for part-of-whole analysis with many categories."},
      {q:"How do you publish to Tableau Public?",opts:["File → Save As → PDF","Server → Tableau Public → Save to Tableau Public","Export → Online","Share → Publish"],ans:1,exp:"Server menu → Tableau Public → Save to Tableau Public. You need a free Tableau Public account. Gets a shareable URL."},
      {q:"Dashboard Actions set to 'Source: All Sheets, Target: All Sheets, Run on: Select' means:",opts:["Clicking anywhere filters nothing","Clicking a mark on any sheet filters all other sheets","Only the source sheet changes","All sheets are always filtered the same"],ans:1,exp:"This setting makes every chart act as a filter for every other chart — click any bar/mark/region and all other charts instantly update."}
    ],defaultCode:`Treemap for Category Sales:
1. Drag "Category" to Marks → Color
2. Drag "Sales" to Marks → Size
3. Drag "Sales" to Marks → Label
4. Marks dropdown → Square
5. → Treemap appears!

Publish to Tableau Public:
1. Create free account at public.tableau.com
2. Tableau Desktop: Server → Tableau Public → Save
3. → Your dashboard is live with a shareable URL`}
  ]
};

// ─── JAVA COURSE ─────────────────────────────────────────────────────────────
export const javaCourse = {
  id:"java", title:"Java Programming", subtitle:"Learn Java from absolute zero with real-world examples", level:"Beginner", color:"#e76f00",
  modules:[
    {id:1,title:"What is Java & Why Learn It?",description:"Understand Java's importance and write your very first program.",content:[
      {type:"concept",title:"☕ Java — The Language Behind Everything",text:"Java is one of the world's most used programming languages, created in 1995.\n\nWhere is Java used?\n• Android apps (3 billion+ devices run Java/Kotlin)\n• Banking software (HDFC, ICICI, SBI core systems)\n• E-commerce backends (Amazon, Flipkart)\n• Enterprise software (SAP, Oracle)\n• Netflix backend microservices\n\nWhy Java?\n• Write Once, Run Anywhere (same code on Windows, Mac, Linux)\n• Strongly typed (catches errors before running)\n• Huge job market in India (most banking IT uses Java)\n• Foundation for Android development"},
      {type:"code",label:"Your first Java program",language:"java",code:`// Every Java program needs a class
// Class name must match filename (Main.java)
public class Main {

    // main() is where execution starts
    public static void main(String[] args) {

        // Print to console
        System.out.println("Hello! I am learning Java!");
        System.out.println("Java powers Android and banking systems.");

        // Simple math
        System.out.println(10 + 5);   // 15
        System.out.println(100 - 30); // 70
        System.out.println(6 * 7);    // 42
        System.out.println(20 / 4);   // 5
    }
}`},
      {type:"tip",title:"💡 Java is strict about syntax",text:"Unlike Python, Java requires: semicolons at end of each statement, curly braces {} for code blocks, and correct capitalisation (String not string). One missing ; = compile error. This strictness makes Java programs more reliable."},
      {type:"realworld",title:"🌍 Real World: Paytm Backend",text:"Paytm processes millions of transactions per day using Java. When you pay ₹50 for chai, that transaction goes through Java code: validate account, check balance, debit sender, credit receiver, generate receipt — all in milliseconds."}
    ],quiz:[
      {q:"What is System.out.println() used for?",opts:["To read user input","To print text to the console","To do mathematical calculations","To create a new class"],ans:1,exp:"System.out.println() prints the given text followed by a new line to the console (output screen)."},
      {q:"Why is Java called 'Write Once, Run Anywhere'?",opts:["It writes code automatically","Java programs run on any operating system without recompiling","Java is always correct","Java runs on any website"],ans:1,exp:"Java compiles to bytecode which runs on the JVM (Java Virtual Machine). Any computer with JVM installed can run the same .class file."},
      {q:"Where does a Java program start executing?",opts:["The first class in the file","The main() method","The first variable declared","The last line of code"],ans:1,exp:"Java always starts execution from the public static void main(String[] args) method — this is the entry point of every Java program."}
    ],defaultCode:`public class Main {
    public static void main(String[] args) {
        // Change the message and run!
        System.out.println("Hello Java!");
        System.out.println("2 + 2 = " + (2+2));
        System.out.println("My first Java program!");
    }
}`},
    {id:2,title:"Variables & Data Types",description:"Learn how Java stores different kinds of data — the building blocks of all programs.",content:[
      {type:"concept",title:"📦 Java Data Types — Strict but Safe",text:"Java requires you to DECLARE the type of every variable. No guessing.\n\nPrimitive types (basic building blocks):\n• int: whole numbers (-2B to 2B)\n• long: very large whole numbers\n• double: decimal numbers\n• boolean: true/false only\n• char: single character\n\nReference types (objects):\n• String: text ('Hello')\n• Arrays: list of same-type values\n• Classes: custom types\n\nDeclaring: type name = value;"},
      {type:"code",label:"All Java data types",language:"java",code:`public class Main {
    public static void main(String[] args) {
        // Integer — whole numbers
        int age = 25;
        int employees = 1000;

        // Long — very large numbers (L suffix)
        long population = 1_400_000_000L;  // India's population

        // Double — decimal numbers
        double salary = 75000.50;
        double pi = 3.14159;

        // Boolean — only true or false
        boolean isEmployed = true;
        boolean hasLoan = false;

        // Char — single character (single quotes)
        char grade = 'A';

        // String — text (double quotes) — NOT primitive!
        String name = "Priya Sharma";
        String city = "Mumbai";

        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Salary: ₹" + salary);
        System.out.println("Employed: " + isEmployed);
    }
}`},
      {type:"code",label:"Type casting and String operations",language:"java",code:`public class Main {
    public static void main(String[] args) {
        // Type casting (convert between types)
        int x = 10;
        double y = (double) x; // int to double: 10.0

        double price = 99.99;
        int approxPrice = (int) price; // double to int: 99 (cuts decimal)

        // String methods
        String product = "  iPhone 15 Pro  ";
        System.out.println(product.trim());        // remove spaces
        System.out.println(product.toLowerCase()); // iphone 15 pro
        System.out.println(product.toUpperCase()); // IPHONE 15 PRO
        System.out.println(product.length());      // character count
        System.out.println(product.contains("iPhone")); // true

        // Concatenation (joining strings)
        String firstName = "Priya";
        String lastName = "Sharma";
        String fullName = firstName + " " + lastName;
        System.out.println("Hello, " + fullName + "!");
    }
}`},
      {type:"realworld",title:"🌍 Real World: Aadhaar Number Validation",text:"The Aadhaar system uses Java to validate: aadhaar number is long (12 digits), name is String, date_of_birth is a Date object, is_verified is boolean. The strict typing means you CAN'T accidentally store a name where an ID goes — the compiler won't allow it."}
    ],quiz:[
      {q:"What data type stores decimal numbers in Java?",opts:["int","float (or double)","String","decimal"],ans:1,exp:"double (and float) store decimal numbers. double is more precise and preferred: double price = 99.99;"},
      {q:"What is the difference between int and long in Java?",opts:["No difference","long holds larger numbers than int","int is for decimals, long for whole numbers","long is faster"],ans:1,exp:"int holds -2,147,483,648 to 2,147,483,647. long holds much larger numbers (~9.2 quintillion). Use long for very large values like phone numbers."},
      {q:"How do you declare a String variable in Java?",opts:["string name = 'Priya'","String name = 'Priya'","String name = \"Priya\"","str name = \"Priya\""],ans:2,exp:"String (capital S) is the class name. Use double quotes for text. Single quotes are only for char."}
    ],defaultCode:`public class Main {
    public static void main(String[] args) {
        // Product information card
        String productName = "Samsung Galaxy S24";
        double price = 79999.00;
        int stock = 145;
        boolean inStock = stock > 0;

        System.out.println("Product: " + productName);
        System.out.println("Price: ₹" + price);
        System.out.println("Stock: " + stock + " units");
        System.out.println("Available: " + inStock);
    }
}`},
    {id:3,title:"Conditions — if, else, switch",description:"Teach your Java programs to make decisions based on different situations.",content:[
      {type:"concept",title:"🚦 Decision Making in Java",text:"Programs need to make decisions. Java uses:\n\n• if: check one condition\n• if-else: two options (true or false)\n• if-else if-else: multiple options\n• switch: many specific cases (like a menu)\n\nCondition operators:\n== equals, != not equals\n> greater than, < less than\n>= greater than or equal, <= less than or equal\n&& AND (both must be true)\n|| OR (either can be true)\n! NOT (flips true/false)"},
      {type:"code",label:"if-else and switch examples",language:"java",code:`public class Main {
    public static void main(String[] args) {
        int score = 78;

        // if - else if - else
        if (score >= 90) {
            System.out.println("Grade: A — Outstanding!");
        } else if (score >= 75) {
            System.out.println("Grade: B — Good job!");
        } else if (score >= 60) {
            System.out.println("Grade: C — Needs improvement");
        } else {
            System.out.println("Grade: F — Please study more");
        }

        // switch statement (for specific values)
        String day = "Monday";
        switch (day) {
            case "Monday":
                System.out.println("Start of work week");
                break;
            case "Friday":
                System.out.println("TGIF!");
                break;
            case "Saturday":
            case "Sunday":
                System.out.println("Weekend!");
                break;
            default:
                System.out.println("Midweek grind");
        }
    }
}`},
      {type:"realworld",title:"🌍 Real World: ATM Cash Withdrawal",text:"ATM machines run Java. When you withdraw ₹5000: if (balance >= 5000 && dailyLimit >= 5000) → dispense cash, update balance; else if (balance < 5000) → 'Insufficient balance'; else → 'Daily limit reached'. Every ATM decision is an if-else chain."}
    ],quiz:[
      {q:"Which operator means 'AND' (both conditions must be true)?",opts:["||","&&","&","AND"],ans:1,exp:"&& is the logical AND operator. Both sides must be true for the overall expression to be true."},
      {q:"What keyword exits a switch case?",opts:["exit","return","break","end"],ans:2,exp:"break exits the switch block. Without break, execution 'falls through' to the next case — usually not what you want."},
      {q:"When would you use switch instead of if-else?",opts:["Always — switch is better","When checking ranges (> < >=)","When checking many specific exact values for one variable","Never — if-else is always better"],ans:2,exp:"switch is cleaner when checking one variable against many specific values (like menu options). if-else is better for ranges and complex conditions."}
    ],defaultCode:`public class Main {
    public static void main(String[] args) {
        double salary = 65000;
        int experience = 3;

        // Loan eligibility checker
        if (salary >= 50000 && experience >= 2) {
            System.out.println("✅ Eligible for home loan");

            if (salary >= 100000) {
                System.out.println("   → Premium rate: 7.5%");
            } else {
                System.out.println("   → Standard rate: 8.5%");
            }
        } else {
            System.out.println("❌ Not eligible yet");
        }
    }
}`},
    {id:4,title:"Loops — Repeating Actions",description:"Repeat code automatically — process every item in a list, print tables, and more.",content:[
      {type:"concept",title:"🔁 Loops — The Power of Automation",text:"A loop repeats code multiple times. Without loops, to print 1 to 100 you'd write 100 print statements. With a loop, you write it once.\n\nThree types of loops in Java:\n• for loop: when you know how many times to repeat\n• while loop: repeat while a condition is true\n• for-each loop: loop through every item in a collection\n\nEvery for loop has:\n1. Initialise (start value)\n2. Condition (when to stop)\n3. Update (change each iteration)"},
      {type:"code",label:"For, while, and for-each loops",language:"java",code:`public class Main {
    public static void main(String[] args) {
        // FOR loop — counting from 1 to 10
        for (int i = 1; i <= 10; i++) {
            System.out.println("Count: " + i);
        }

        // FOR loop — multiplication table of 7
        for (int i = 1; i <= 10; i++) {
            System.out.println("7 x " + i + " = " + (7 * i));
        }

        // WHILE loop — keep asking until balance is 0
        int balance = 1000;
        while (balance > 0) {
            balance -= 100; // deduct 100 each iteration
            System.out.println("Remaining balance: ₹" + balance);
        }

        // FOR-EACH — loop through every item in an array
        String[] cities = {"Mumbai", "Delhi", "Bangalore", "Chennai"};
        for (String city : cities) {
            System.out.println("City: " + city);
        }
    }
}`},
      {type:"realworld",title:"🌍 Real World: Email Newsletter System",text:"When Swiggy sends promotional emails to 50 million users, a Java for loop runs: for (User user : allUsers) { sendEmail(user.email, promoTemplate); }. One loop, 50 million emails. Without loops, they'd need to write the send command 50 million times."}
    ],quiz:[
      {q:"In a for loop: for(int i=0; i<5; i++), how many times does it run?",opts:["4 times","5 times","6 times","Infinite"],ans:1,exp:"i starts at 0, runs while i<5: i=0,1,2,3,4. That's 5 iterations. Loop stops when i becomes 5."},
      {q:"When would you choose a while loop over a for loop?",opts:["Always use while","When you don't know in advance how many times to loop","When iterating over arrays","When counting from 1 to 10"],ans:1,exp:"while is best when the number of iterations isn't known — loop until a condition changes (user enters valid input, file is read, etc.)."},
      {q:"What does i++ mean in a for loop?",opts:["Multiply i by i","Add 1 to i (same as i = i + 1)","Create a new variable","Print i"],ans:1,exp:"i++ is the increment operator — it adds 1 to i after each iteration. i-- subtracts 1. i+=2 adds 2."}
    ],defaultCode:`public class Main {
    public static void main(String[] args) {
        // Print a simple interest table
        double principal = 100000; // ₹1 lakh
        double rate = 8.5;         // 8.5% per year

        System.out.println("Year | Interest | Total");
        System.out.println("-----|----------|-------");

        for (int year = 1; year <= 5; year++) {
            double interest = principal * rate * year / 100;
            double total = principal + interest;
            System.out.printf("%4d | %8.2f | %.2f%n",
                              year, interest, total);
        }
    }
}`},
    {id:5,title:"Arrays — Storing Multiple Values",description:"Store and process multiple values of the same type efficiently.",content:[
      {type:"concept",title:"📦 Arrays = Ordered Collection of Same Type",text:"An array stores multiple values of the SAME type in one variable.\n\nThink of it as a row of numbered boxes:\nBox 0 | Box 1 | Box 2 | Box 3 | Box 4\n  85  |  92   |  78   |  95   |  88\n\nIMPORTANT: Java arrays are ZERO-INDEXED.\nFirst element = index 0\nLast element = index (length - 1)\n\nArrays have FIXED SIZE — once created, size cannot change.\nFor dynamic size, use ArrayList."},
      {type:"code",label:"Array creation and operations",language:"java",code:`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        // Declare and initialise array
        int[] scores = {85, 92, 78, 95, 88};
        String[] names = {"Priya", "Raj", "Ananya", "Karan"};

        // Access elements (0-indexed!)
        System.out.println(scores[0]); // 85 (first)
        System.out.println(scores[4]); // 88 (last)

        // Array length
        System.out.println(scores.length); // 5

        // Change an element
        scores[2] = 80;

        // Loop through array
        for (int score : scores) {
            System.out.println("Score: " + score);
        }

        // Sort array
        Arrays.sort(scores);
        System.out.println(Arrays.toString(scores)); // [78, 80, 85, 88, 92, 95]

        // Find max manually
        int max = scores[0];
        for (int s : scores) {
            if (s > max) max = s;
        }
        System.out.println("Highest score: " + max);
    }
}`},
      {type:"realworld",title:"🌍 Real World: Flipkart Product Ratings",text:"Flipkart stores all ratings for a product in an array: int[] ratings = {5, 4, 3, 5, 4, 2, 5, 5}. To show '4.1 average rating', they loop through and sum all values, divide by length. Simple array operation, but done for millions of products."}
    ],quiz:[
      {q:"What index is the FIRST element of an array in Java?",opts:["1","0","-1","Depends on the array"],ans:1,exp:"Java arrays are zero-indexed. The first element is at index 0, second at index 1, etc."},
      {q:"How do you get the length of an array called 'scores'?",opts:["scores.size()","scores.count()","scores.length","len(scores)"],ans:2,exp:"Arrays have a .length property (not a method — no parentheses). ArrayList uses .size() method."},
      {q:"Can you change the size of an array after creating it in Java?",opts:["Yes, use resize()","Yes, just add elements","No, arrays have fixed size in Java","Yes, with Arrays.resize()"],ans:2,exp:"Arrays in Java have fixed size. Once created as new int[5], it always holds exactly 5 elements. Use ArrayList for dynamic sizing."}
    ],defaultCode:`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        double[] monthlySales = {42000, 55000, 48000,
                                  67000, 73000, 81000};

        double total = 0;
        for (double sale : monthlySales) {
            total += sale;
        }

        System.out.println("Total Sales: ₹" + total);
        System.out.printf("Average Monthly: ₹%.2f%n",
                          total / monthlySales.length);

        Arrays.sort(monthlySales);
        System.out.println("Best month: ₹" +
            monthlySales[monthlySales.length - 1]);
    }
}`},
    {id:6,title:"Methods — Reusable Functions",description:"Write code once and call it from anywhere — the foundation of organised programs.",content:[
      {type:"concept",title:"⚙️ Methods = Java's Functions",text:"A method (Java calls functions 'methods') is a named block of code that performs a specific task.\n\nAnatomy of a method:\npublic static returnType methodName(parameters) { body }\n\n• public static: accessible from main method\n• returnType: what type does it give back? (int, String, void=nothing)\n• methodName: what you call it\n• parameters: inputs it needs\n\nWhy? Write ONCE, call ANYWHERE. Change in one place, updates everywhere."},
      {type:"code",label:"Methods with different return types",language:"java",code:`public class Main {

    // Method that returns an int
    static int add(int a, int b) {
        return a + b;
    }

    // Method that returns a double — EMI calculator
    static double calculateEMI(double principal, double rate, int months) {
        double r = rate / 100 / 12; // monthly rate
        return principal * r * Math.pow(1+r, months)
               / (Math.pow(1+r, months) - 1);
    }

    // Method that returns a String
    static String getGrade(int score) {
        if (score >= 90) return "A";
        if (score >= 75) return "B";
        if (score >= 60) return "C";
        return "F";
    }

    // void method — returns nothing, just does something
    static void printLine() {
        System.out.println("─".repeat(40));
    }

    public static void main(String[] args) {
        System.out.println(add(15, 27)); // 42

        double emi = calculateEMI(500000, 9.5, 60);
        System.out.printf("EMI: ₹%.2f/month%n", emi);

        System.out.println(getGrade(85));  // B
        printLine(); // prints a divider
    }
}`},
      {type:"realworld",title:"🌍 Real World: IRCTC Seat Booking",text:"IRCTC has methods like: checkSeatAvailability(trainNo, date, class), bookSeat(userId, trainNo, date, class, seatNo), generatePNR(bookingDetails), sendConfirmation(userId, pnr). Each method does one job. Thousands of developers wrote and use these methods without knowing each other's code."}
    ],quiz:[
      {q:"What does 'void' mean as a return type?",opts:["The method returns nothing","The method returns zero","The method returns null","The method is empty"],ans:0,exp:"void means the method doesn't return any value — it just performs an action (like printing) without giving anything back."},
      {q:"What is a parameter?",opts:["A variable inside the method body","An input value that the caller provides to the method","The output of the method","A type of loop inside a method"],ans:1,exp:"Parameters are the inputs a method needs to do its job. static int add(int a, int b) — a and b are parameters."},
      {q:"What does the 'return' statement do in a method?",opts:["Prints the value","Restarts the method","Sends a value back to the caller and exits the method","Creates a new variable"],ans:2,exp:"return value exits the method immediately and sends the value back to wherever the method was called from."}
    ],defaultCode:`public class Main {

    static double applyDiscount(double price, int discountPercent) {
        return price * (1 - discountPercent / 100.0);
    }

    static void printReceipt(String item, double original, int discount) {
        double final_price = applyDiscount(original, discount);
        System.out.println("Item: " + item);
        System.out.printf("Original: ₹%.2f%n", original);
        System.out.printf("Discount: %d%%%n", discount);
        System.out.printf("Final: ₹%.2f%n", final_price);
    }

    public static void main(String[] args) {
        printReceipt("iPhone 15", 89999, 15);
    }
}`},
    {id:7,title:"Object-Oriented Programming — Classes",description:"The heart of Java — model real-world things as objects with data and behaviour.",content:[
      {type:"concept",title:"🏛️ OOP — The Way Java Thinks",text:"Object-Oriented Programming models the world as objects.\n\nA CLASS is the blueprint (like an architect's drawing)\nAn OBJECT is an instance built from that blueprint (like the actual house)\n\nExample:\n• Class: 'BankAccount' (blueprint)\n• Objects: Priya's account, Raj's account (actual accounts)\n\nEvery object has:\n• Fields (data): accountNumber, balance, owner\n• Methods (behaviour): deposit(), withdraw(), checkBalance()"},
      {type:"code",label:"Creating and using classes",language:"java",code:`// Define the class (blueprint)
class BankAccount {
    // Fields — data that each object holds
    String owner;
    long accountNumber;
    double balance;

    // Constructor — called when creating a new object
    BankAccount(String owner, long accountNo, double initialBalance) {
        this.owner = owner;
        this.accountNumber = accountNo;
        this.balance = initialBalance;
    }

    // Methods — what the object can do
    void deposit(double amount) {
        balance += amount;
        System.out.println("Deposited ₹" + amount +
                           ". New balance: ₹" + balance);
    }

    void withdraw(double amount) {
        if (amount > balance) {
            System.out.println("❌ Insufficient balance!");
        } else {
            balance -= amount;
            System.out.println("Withdrawn ₹" + amount +
                               ". Remaining: ₹" + balance);
        }
    }

    void printStatement() {
        System.out.println("Account: " + accountNumber);
        System.out.println("Owner: " + owner);
        System.out.printf("Balance: ₹%.2f%n", balance);
    }
}

public class Main {
    public static void main(String[] args) {
        // Create objects (instances) from the class
        BankAccount priya = new BankAccount("Priya", 1234567890L, 50000);
        BankAccount raj   = new BankAccount("Raj",   9876543210L, 25000);

        priya.deposit(10000);
        priya.withdraw(5000);
        priya.printStatement();
    }
}`},
      {type:"realworld",title:"🌍 Real World: Food Delivery App",text:"Swiggy's code has: class Restaurant { String name; double rating; boolean isOpen; List menu; void acceptOrder(Order o); }. class DeliveryAgent { String name; Location current; void pickupOrder(); }. Real software = collections of classes representing real-world entities."}
    ],quiz:[
      {q:"What is the difference between a class and an object?",opts:["No difference","Class is the blueprint/template, object is a specific instance built from it","Object is the blueprint, class is the instance","Class is for data, object is for methods"],ans:1,exp:"Class = blueprint (like a house plan). Object = actual instance (like a specific house built from that plan). You create many objects from one class."},
      {q:"What is a constructor?",opts:["A method that deletes objects","A special method called automatically when creating a new object (new ClassName())","Any method in the class","The main method"],ans:1,exp:"Constructor runs automatically when you use 'new'. It initialises the object's fields. Same name as the class, no return type."},
      {q:"What does 'this' refer to inside a class?",opts:["The main method","The parent class","The current object being operated on","A static variable"],ans:2,exp:"'this' refers to the current instance of the class. Used to distinguish between field names and parameter names when they're the same."}
    ],defaultCode:`class Product {
    String name;
    double price;
    int quantity;

    Product(String name, double price, int qty) {
        this.name = name;
        this.price = price;
        this.quantity = qty;
    }

    double totalValue() {
        return price * quantity;
    }

    void printInfo() {
        System.out.println("Product: " + name);
        System.out.printf("Price: ₹%.2f | Qty: %d | Value: ₹%.2f%n",
                          price, quantity, totalValue());
    }
}

public class Main {
    public static void main(String[] args) {
        Product p1 = new Product("Rice 5kg", 320.0, 50);
        Product p2 = new Product("Dal 1kg",  145.0, 100);
        p1.printInfo();
        p2.printInfo();
    }
}`},
    {id:8,title:"Inheritance — Reusing Code",description:"Build new classes on top of existing ones — avoid repeating yourself.",content:[
      {type:"concept",title:"👨‍👩‍👧 Inheritance — Child Inherits from Parent",text:"Inheritance lets one class inherit fields and methods from another.\n\nExample:\n• Animal class has: name, age, eat(), sleep()\n• Dog EXTENDS Animal — gets eat() and sleep() for FREE\n• Dog also has: breed, bark() — its own additions\n\nBenefits:\n• Don't repeat common code\n• Add new features without breaking existing code\n• Organise related classes\n\nKeyword: extends"},
      {type:"code",label:"Inheritance example",language:"java",code:`// Parent class
class Employee {
    String name;
    int id;
    double baseSalary;

    Employee(String name, int id, double salary) {
        this.name = name;
        this.id = id;
        this.baseSalary = salary;
    }

    double calculateSalary() {
        return baseSalary;
    }

    void printInfo() {
        System.out.println("ID: " + id + " | Name: " + name);
        System.out.printf("Salary: ₹%.2f%n", calculateSalary());
    }
}

// Child class — inherits from Employee
class Manager extends Employee {
    double teamBonus;

    Manager(String name, int id, double salary, double bonus) {
        super(name, id, salary); // calls parent constructor
        this.teamBonus = bonus;
    }

    @Override // Override parent method
    double calculateSalary() {
        return baseSalary + teamBonus; // managers get bonus!
    }
}

public class Main {
    public static void main(String[] args) {
        Employee emp = new Employee("Priya", 101, 55000);
        Manager mgr = new Manager("Raj", 201, 80000, 20000);

        emp.printInfo(); // Salary: ₹55,000
        mgr.printInfo(); // Salary: ₹1,00,000 (with bonus)
    }
}`},
      {type:"realworld",title:"🌍 Real World: Payment System",text:"A payment app has: class Payment (common: amount, date, status). Then: class UPIPayment extends Payment (adds: upiId, vpa). class CardPayment extends Payment (adds: cardNumber, cvv). class NetBanking extends Payment (adds: bankCode, ifsc). All share common Payment behaviour, each adds its own specifics."}
    ],quiz:[
      {q:"Which keyword makes a class inherit from another?",opts:["implements","inherits","extends","uses"],ans:2,exp:"extends makes a class inherit from another. class Dog extends Animal gives Dog all of Animal's fields and methods."},
      {q:"What does 'super()' do in a child class constructor?",opts:["Calls a super-fast version of the method","Calls the parent class's constructor","Creates a parent class object","Deletes the parent class"],ans:1,exp:"super() calls the parent class's constructor, initialising the inherited fields. Must be the first statement in the child constructor."},
      {q:"What is method overriding?",opts:["Calling a method twice","Using a method from the parent class without changes","Redefining an inherited method in the child class with @Override","Deleting a parent method"],ans:2,exp:"@Override lets a child class provide its own implementation of a method inherited from the parent. The child's version runs instead of the parent's."}
    ],defaultCode:`class Vehicle {
    String brand;
    int speed;

    Vehicle(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    String describe() {
        return brand + " (max " + speed + " km/h)";
    }
}

class ElectricVehicle extends Vehicle {
    int batteryKm;

    ElectricVehicle(String brand, int speed, int range) {
        super(brand, speed);
        this.batteryKm = range;
    }

    @Override
    String describe() {
        return super.describe() + " | Range: " + batteryKm + "km";
    }
}

public class Main {
    public static void main(String[] args) {
        Vehicle v = new Vehicle("Honda City", 180);
        ElectricVehicle ev = new ElectricVehicle("Tata Nexon EV", 150, 465);
        System.out.println(v.describe());
        System.out.println(ev.describe());
    }
}`},
    {id:9,title:"Collections — ArrayList & HashMap",description:"Dynamic data structures that grow and shrink — far more flexible than arrays.",content:[
      {type:"concept",title:"📚 Java Collections Framework",text:"Arrays have FIXED size. Collections are DYNAMIC — they grow and shrink automatically.\n\nMost important collections:\n• ArrayList: dynamic list (like a growable array)\n• HashMap: key-value pairs (like a dictionary/contact book)\n• HashSet: unique values, no duplicates\n• LinkedList: fast insertions at any position\n\nAll in java.util package — import java.util.*; at top."},
      {type:"code",label:"ArrayList and HashMap examples",language:"java",code:`import java.util.*;

public class Main {
    public static void main(String[] args) {

        // ─── ARRAYLIST ──────────────────────────────────
        ArrayList<String> cities = new ArrayList<>();

        cities.add("Mumbai");
        cities.add("Delhi");
        cities.add("Bangalore");
        cities.add("Chennai");

        System.out.println(cities.get(0)); // Mumbai
        System.out.println(cities.size()); // 4

        cities.remove("Delhi");
        Collections.sort(cities); // alphabetical sort

        for (String city : cities) {
            System.out.println(city);
        }

        // ─── HASHMAP ────────────────────────────────────
        HashMap<String, Integer> salesByCity = new HashMap<>();

        salesByCity.put("Mumbai", 92000);
        salesByCity.put("Delhi", 78000);
        salesByCity.put("Bangalore", 65000);

        System.out.println(salesByCity.get("Mumbai")); // 92000

        // Loop through all entries
        for (Map.Entry<String, Integer> entry : salesByCity.entrySet()) {
            System.out.println(entry.getKey() + ": ₹" + entry.getValue());
        }

        // Check if key exists
        if (salesByCity.containsKey("Chennai")) {
            System.out.println("Chennai data exists");
        }
    }
}`},
      {type:"realworld",title:"🌍 Real World: Swiggy Order Queue",text:"Swiggy maintains an active order queue using ArrayList<Order>. When you place an order: orders.add(yourOrder). When delivered: orders.remove(yourOrder). The restaurant's menu is a HashMap<String, Double> — dish name maps to price. These two collections run half the app."}
    ],quiz:[
      {q:"How is ArrayList different from a regular array?",opts:["No difference","ArrayList can grow and shrink dynamically; arrays have fixed size","ArrayList is slower always","Arrays can hold multiple types"],ans:1,exp:"ArrayList is dynamic — you can add/remove elements freely. Arrays are fixed-size once created."},
      {q:"What does HashMap.get('Mumbai') do?",opts:["Removes Mumbai from the map","Returns the value associated with key 'Mumbai'","Checks if Mumbai exists","Returns all keys"],ans:1,exp:"get(key) returns the value associated with that key. If the key doesn't exist, returns null."},
      {q:"When would you use a HashSet?",opts:["When order matters","When you need key-value pairs","When you need to store only unique values with no duplicates","When you need an index"],ans:2,exp:"HashSet stores only unique values — adding a duplicate is silently ignored. Perfect for tracking which users have seen an ad, or unique visitors."}
    ],defaultCode:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Shopping cart using ArrayList
        ArrayList<String> cart = new ArrayList<>();
        HashMap<String, Double> prices = new HashMap<>();

        prices.put("Rice 5kg", 320.0);
        prices.put("Milk 2L",  90.0);
        prices.put("Bread",    45.0);

        cart.add("Rice 5kg");
        cart.add("Milk 2L");
        cart.add("Bread");

        double total = 0;
        System.out.println("🛒 Shopping Cart:");
        for (String item : cart) {
            double price = prices.get(item);
            System.out.printf("  %-12s ₹%.2f%n", item, price);
            total += price;
        }
        System.out.printf("Total: ₹%.2f%n", total);
    }
}`},
    {id:10,title:"Java Project — Library Management System",description:"Build a complete Java project using all concepts: classes, collections, methods, OOP.",content:[
      {type:"concept",title:"🚀 Final Project: Library Management System",text:"Build a complete Library Management System using everything you've learned:\n\n• Book class (fields: title, author, isbn, isAvailable)\n• Member class (extends a Person class)\n• Library class with ArrayList<Book>\n• Methods: addBook(), issueBook(), returnBook(), searchBook()\n• HashMap to track issued books (isbn → memberId)\n\nThis is a real system — many college libraries run similar Java programs."},
      {type:"code",label:"Complete Library System",language:"java",code:`import java.util.*;

class Book {
    String title, author, isbn;
    boolean isAvailable = true;

    Book(String title, String author, String isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
    }

    void display() {
        System.out.printf("%-30s | %-20s | %s | %s%n",
            title, author, isbn,
            isAvailable ? "Available" : "Issued");
    }
}

class Library {
    ArrayList<Book> books = new ArrayList<>();
    HashMap<String, String> issuedBooks = new HashMap<>(); // isbn → memberId

    void addBook(Book book) {
        books.add(book);
        System.out.println("Added: " + book.title);
    }

    void issueBook(String isbn, String memberId) {
        for (Book b : books) {
            if (b.isbn.equals(isbn)) {
                if (b.isAvailable) {
                    b.isAvailable = false;
                    issuedBooks.put(isbn, memberId);
                    System.out.println("✅ Issued '" + b.title + "' to " + memberId);
                } else {
                    System.out.println("❌ Book already issued!");
                }
                return;
            }
        }
        System.out.println("❌ Book not found!");
    }

    void returnBook(String isbn) {
        for (Book b : books) {
            if (b.isbn.equals(isbn) && !b.isAvailable) {
                b.isAvailable = true;
                issuedBooks.remove(isbn);
                System.out.println("✅ Returned: " + b.title);
                return;
            }
        }
        System.out.println("❌ This book was not issued from our library.");
    }

    void showAllBooks() {
        System.out.println("\n📚 Library Catalogue:");
        System.out.printf("%-30s | %-20s | %-15s | %s%n",
                          "Title", "Author", "ISBN", "Status");
        System.out.println("-".repeat(80));
        for (Book b : books) b.display();
    }
}

public class Main {
    public static void main(String[] args) {
        Library lib = new Library();

        lib.addBook(new Book("Clean Code", "Robert Martin", "ISBN-001"));
        lib.addBook(new Book("Java: Complete Reference", "Schildt", "ISBN-002"));
        lib.addBook(new Book("The Pragmatic Programmer", "Hunt & Thomas", "ISBN-003"));

        lib.showAllBooks();

        lib.issueBook("ISBN-001", "MEMBER-101");
        lib.issueBook("ISBN-001", "MEMBER-102"); // should fail

        lib.showAllBooks();

        lib.returnBook("ISBN-001");
        lib.showAllBooks();
    }
}`},
      {type:"success",title:"🎉 Java Course Complete!",text:"You can now:\n✅ Write Java programs with correct syntax\n✅ Use all data types (int, double, String, boolean)\n✅ Control flow with if-else, switch, loops\n✅ Create and use Arrays\n✅ Write reusable methods\n✅ Build classes and objects (OOP)\n✅ Use Inheritance and method overriding\n✅ Use ArrayList and HashMap\n✅ Build real-world programs\n\nJava is the #1 language for banking and enterprise software in India. With this foundation, you can pursue Android development, Spring Boot backend, or enterprise Java roles!"}
    ],quiz:[
      {q:"In the Library system, why use HashMap<String,String> for issued books?",opts:["HashMaps are always better","To quickly look up which member has a specific book by ISBN key","To store books in alphabetical order","To prevent duplicate books"],ans:1,exp:"HashMap<isbn, memberId> allows O(1) lookup — instantly find who has a book by its ISBN, without looping through all records."},
      {q:"Why does Library use ArrayList<Book> instead of Book[]?",opts:["ArrayList is newer","ArrayList grows dynamically as books are added/removed; array has fixed size","Arrays don't work with classes","ArrayList is faster always"],ans:1,exp:"Libraries add and remove books continuously. ArrayList handles dynamic sizing automatically — no need to decide how many books upfront."},
      {q:"What real-world Java skill did you practice in this project?",opts:["Web development","Database management","Object-oriented design with multiple interacting classes","Machine learning"],ans:2,exp:"This project used classes, objects, inheritance concepts, ArrayList, HashMap, methods, and control flow — the core of real Java enterprise development."}
    ],defaultCode:`// Extend the library system — try adding a search function!
import java.util.*;

class SimpleLibrary {
    ArrayList<String> books = new ArrayList<>();

    void addBook(String title) { books.add(title); }

    void search(String keyword) {
        System.out.println("Results for '" + keyword + "':");
        for (String book : books) {
            if (book.toLowerCase().contains(keyword.toLowerCase())) {
                System.out.println("  ✓ " + book);
            }
        }
    }
}

public class Main {
    public static void main(String[] args) {
        SimpleLibrary lib = new SimpleLibrary();
        lib.addBook("Java Programming");
        lib.addBook("Python Data Science");
        lib.addBook("Advanced Java");
        lib.search("java"); // finds 2 books!
    }
}`}
  ]
};
