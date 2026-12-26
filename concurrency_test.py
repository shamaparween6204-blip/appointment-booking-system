import requests
from concurrent.futures import ThreadPoolExecutor

url = "http://localhost:8080/api/appointments"

def book_appointment(customer_name, email):

    appointment = {
        "customerName": customer_name,
        "email": email,
        "appointmentDate": "2026-12-25",
        "appointmentTime": "14:00:00",
        "reason": "Consultation",
        "status": "BOOKED"
    }

    try:
        response = requests.post(url, json=appointment)

        return {
            "Customer": customer_name,
            "Status Code": response.status_code,
            "Response": response.json()
        }

    except requests.exceptions.RequestException as error:
        return {
            "Customer": customer_name,
            "Error": str(error)
        }


with ThreadPoolExecutor(max_workers=2) as executor:

    future1 = executor.submit(
        book_appointment,
        "Customer One",
        "customer1@example.com"
    )

    future2 = executor.submit(
        book_appointment,
        "Customer Two",
        "customer2@example.com"
    )

    print(future1.result())
    print(future2.result())