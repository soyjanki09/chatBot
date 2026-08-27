function sendMessage(){
    let input=document.getElementById("userInput");
    let message=input.value.toLowerCase();
    let chatBox=document.getElementById("chatBox");

    chatBox.innerHTML+=`<div class="user">${input.value}</div>`;

    let reply=" ";
    if(message.includes("hi")){
        reply="Hello! How can i help you?";
    }
    else if(message.includes("hello")){
        reply="Hi there! Ask me anything!";
    }
    else if(message.includes("hey")){
        reply="Hey! What's up?";
    }
    else if(message.includes("how are you")){
        reply="I'm doing great! Thanks for asking";
    }
    else if(message.includes("good morning")){
        reply="Good Morning! Have a great day!";
    }
    else if(message.includes("good night")){
        reply="Good Night! Sweet dreams!";
    }
    else if(message.includes("what is your name")){
        reply="My name is chatBot";
    }
    else if(message.includes("your name")){
        reply="I'm chatBot! Nice to meet you!";
    }
    else if(message.includes("who are you")){
        reply="I'm a simple chatBot created to answer your questions.";
    }
    else if(message.includes("what can you do")){
        reply="I can answer your questions";
    }
    else if(message.includes("courses")){
        reply="We offer:BCA,BBA,B.SC,B.COM,BA,MBA,MCA,B.TECH";
    }
    else if(message.includes("bca")){
        reply="Bachelor of Computer Applications(3 years,₹40,000/year)";
    }
    else if(message.includes("bba")){
        reply="Bachelor of Business Administration(3 years,₹35,000/year)";
    }
    else if(message.includes("b.tech")){
        reply="Bachelor of Technology(4 years,₹85,000/year)";
    }
    else if(message.includes("eligibility")){
        reply="UG:12th with 45-50% passed";
    }
    else if(message.includes("fees")){
        reply="Fees vary by course.BCA:₹40K,BBA:₹35K,MBA:₹1.5L per year";
    }
    else if(message.includes("scholarship")){
        reply="Merit(50% off),sports(30% off),EWS(100% off),Girl child(25% off)";
    }
    else if(message.includes("admission process")){
        reply="1.Fill form 2.Upload docs 3.pay fee 4.Enterance exam 5.counseling 6.Confirm admission";
    }
    else if(message.includes("hostel")){
        reply="Hostel available:₹60,000/year(includes food,wifi";
    }
    else if(message.includes("placement")){
        reply="Highest package:₹25LPA | Average:₹6LPA | 92% placement rate";
    }
    else if(message.includes("contact")){
        reply="call:+91 8679453392 | Email:admission@collage.com";
    }
    else if(message.includes("address")){
        reply="Mumbai collage, sector12,vashi,Navi Mumbai-400001";
    }
    else{
        reply="sorry,I didn't understand that.";
    }
    chatBox.innerHTML+=`<div class="bot">${reply}</div>`;
    input.value=" ";
}