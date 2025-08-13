# rpa-scripts/send_confirmation.py

import sys
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

# Find and load the .env file from the backend folder
dotenv_path = os.path.join(os.path.dirname(__file__), '../backend/.env')
load_dotenv(dotenv_path)

def send_email(recipient_email, user_name, slot_number, start_time):
    sender_email = os.getenv("EMAIL_USER")
    password = os.getenv("EMAIL_PASS")

    if not sender_email or not password:
        print("Error: Email credentials (EMAIL_USER, EMAIL_PASS) not found.")
        sys.exit(1)

    # Create the email message
    message = MIMEMultipart("alternative")
    message["Subject"] = "Your Parking Booking Confirmation"
    message["From"] = sender_email
    message["To"] = recipient_email

    html = f"""
    <html>
    <body>
        <h3>Booking Confirmed!</h3>
        <p>Hi {user_name},</p>
        <p>Your booking for parking slot <strong>{slot_number}</strong> is confirmed.</p>
        <p>Start Time: {start_time}</p>
        <p>Thank you for using our Automated Parking System!</p>
    </body>
    </html>
    """
    message.attach(MIMEText(html, "html"))

    # Connect to the server and send the email
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(sender_email, password)
            server.sendmail(sender_email, recipient_email, message.as_string())
        print(f"Confirmation email sent successfully to {recipient_email}")
    except Exception as e:
        print(f"Error sending email: {e}")

if __name__ == "__main__":
    if len(sys.argv) > 4:
        send_email(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        print("Error: Missing arguments. Required: recipient_email, user_name, slot_number, start_time")