<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php'; // Ensure the path is correct for your PHPMailer installation

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $firstName = $_POST['firstName'];
    $lastName = $_POST['lastName'];
    $email = $_POST['email'];
    $serviceType = $_POST['serviceType'];
    $messageContent = $_POST['message'];
    
    $mail = new PHPMailer(true);

    try {
        // SMTP server configuration
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'alamsaloo50@gmail.com'; // Your Gmail address
        $mail->Password = 'wkny ewdz tpee dlat'; // Replace with your App Password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;

        // Sender's information
        $mail->setFrom($email, $firstName . ' ' . $lastName); // User's email as the sender
        $mail->addReplyTo($email, $firstName . ' ' . $lastName); // Reply to user's email

        // Recipient
        $mail->addAddress('alamsaloo50@gmail.com'); // Your email where the form data will be sent

        // Email subject and body
        $mail->isHTML(true);
        $mail->Subject = 'New Enquiry from ' . $firstName . ' ' . $lastName;
        
        $mailBody = "
            <h2>New Enquiry Details</h2>
            <p><strong>First Name:</strong> {$firstName}</p>
            <p><strong>Last Name:</strong> {$lastName}</p>
            <p><strong>Email:</strong> {$email}</p>
            <p><strong>Service Type:</strong> {$serviceType}</p>
            <p><strong>Message:</strong> {$messageContent}</p>
        ";
        $mail->Body = $mailBody;

        if ($mail->send()) {
            echo "Your message has been sent successfully!";
        } else {
            echo "Failed to send the message. Please try again later.";
        }

    } catch (Exception $e) {
        echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
    }
}
?>
