# Web Development - Form 2
You are tasked with creating a form for a website that collects user information, including
first name and last name, email, password, and Canadian postal code. Add a list box
and include 5 cities. You need to ensure that the form is validated before submission and
that the data is exported to a file when the user clicks the submit button.

## Requirements
1. Use HTML to create a form with the following fields:<br>
&nbsp;&nbsp;&nbsp;&nbsp;• First and last name <br>
&nbsp;&nbsp;&nbsp;&nbsp;• Email address (input type="email") <br>
&nbsp;&nbsp;&nbsp;&nbsp;• Password (input type="password") by implementing a password visibility
toggle see instruction on instruction section.<br>
&nbsp;&nbsp;&nbsp;&nbsp;• Retype a password.<br>
&nbsp;&nbsp;&nbsp;&nbsp;• Canadian postal code (input type="text")<br>
&nbsp;&nbsp;&nbsp;&nbsp;• List box containing at least 5 cities in Quebec and New York city.<br>
&nbsp;&nbsp;&nbsp;&nbsp;• Submit button.<br><br>
2. Use CSS to style the form to make it visually appealing.<br><br>
3. Use JavaScript and the DOM to:<br>
&nbsp;&nbsp;&nbsp;&nbsp;• Validate the email address to ensure it is in the correct format.<br>
&nbsp;&nbsp;&nbsp;&nbsp;• Validate the password to ensure it meets certain criteria (e.g., minimum
length=6 and containing at least one special character and one number).<br>
&nbsp;&nbsp;&nbsp;&nbsp;• The second password must match the first password.<br>
&nbsp;&nbsp;&nbsp;&nbsp;• Validate the Canadian postal code to ensure it follows the correct format
(e.g., A1A 1A1).<br>
&nbsp;&nbsp;&nbsp;&nbsp;• You must use the DOM coding to access the list box class and remove New
York city and add a new Quebec City (add remove city button and hide it
after removing New York City from the list box).<br><br>
4. When the form is submitted and all fields are valid, load a popup confirmation
displayed all information filled by the user. If the user does not confirm, close the
popup, and display the form again without resetting. If the user confirms all data
export the form data to a file named "yourname_data.txt" in the following format:<br>
&nbsp;&nbsp;&nbsp;&nbsp;```Email: [user_email]```<br>
&nbsp;&nbsp;&nbsp;&nbsp;```Password: [user_password]```<br>
&nbsp;&nbsp;&nbsp;&nbsp;```Postal Code: [user_postal_code]```<br>


## Instructions
1. Create an HTML file (index.html) with the form structure and include CSS for
styling (styles.css).
2. Use JavaScript (script.js) to handle form validation and data export.
3. Validate a password format that contains at least 6 characters, one special character, and one number.
4. Validate the postal code that follows the Canadian format ("A1A 1A1") where "A" represents a letter and "1" represents a digit.
5. Implement a password visibility toggle. Have the passwords hidden by default.
6. Make sure all the fields include a placeholder text
