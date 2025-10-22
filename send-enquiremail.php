<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Load Composer's autoloader
require 'vendor/autoload.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect form data
    $firstName = $_POST['firstName'];
    $lastName = $_POST['lastName'];
    $company = $_POST['company'];
    $phone = $_POST['phone'];
    $email = $_POST['email'];
    $service = $_POST['service'];
    $commodity = $_POST['commodity'];
    $cargo = $_POST['cargo'];
    $packages = $_POST['packages'];
    $weight = $_POST['weight'];
    $specialInstructions = $_POST['specialInstructions'];

    // Create a new PHPMailer instance
    $mail = new PHPMailer(true);

    try {
        //Server settings
        $mail->isSMTP();                                      // Set mailer to use SMTP
        $mail->Host       = 'smtp.gmail.com';                 // Specify main and backup SMTP servers
        $mail->SMTPAuth   = true;                             // Enable SMTP authentication
        $mail->Username   = 'alamsaloo50@gmail.com';            // Your Gmail address
        $mail->Password   = 'wkny ewdz tpee dlat';            // Your Gmail App password
        $mail->SMTPSecure = 'tls';                            // Enable TLS encryption, `ssl` also accepted
        $mail->Port       = 587;                              // TCP port to connect to

        //Recipients
        $mail->setFrom($email, $firstName . ' ' . $lastName);
        $mail->addAddress('alamsaloo50@gmail.com');          // Add your email address to receive form details

        // Content
        $mail->isHTML(true);                                  // Set email format to HTML
        $mail->Subject = 'New Enquiry from Website';
        $mail->Body    = "
        <html>
        <head>
          <title>New Enquiry</title>
        </head>
        <body>
          <h2>Enquiry Details</h2>
          <p><strong>First Name:</strong> $firstName</p>
          <p><strong>Last Name:</strong> $lastName</p>
          <p><strong>Company:</strong> $company</p>
          <p><strong>Phone:</strong> $phone</p>
          <p><strong>Email:</strong> $email</p>
          <p><strong>Service:</strong> $service</p>
          <p><strong>Commodity:</strong> $commodity</p>
          <p><strong>Cargo:</strong> $cargo</p>
          <p><strong>No. of Packages:</strong> $packages</p>
          <p><strong>Gross Weight (kg):</strong> $weight</p>
          <p><strong>Special Instructions:</strong> $specialInstructions</p>
        </body>
        </html>
        ";

        // Send the email
        $mail->send();
        echo "Enquiry sent successfully!";
    } catch (Exception $e) {
        echo "Failed to send enquiry. Mailer Error: {$mail->ErrorInfo}";
    }
}
?>
