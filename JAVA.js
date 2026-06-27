let firstName="Gasser";
let lastName="Mazen";
let fullName=firstName+" "+lastName;

let course="Java script";

let quiz1=60;
let quiz2=80;
let quiz3=100;
let total=quiz1+quiz2+quiz3;

let average=total/3;
let roundAverage=Math.round(average);

let highScore=Math.max(quiz1,quiz2,quiz3);
let minScore=Math.min(quiz1,quiz2,quiz3);

let pass=quiz1>=50 && quiz2>=50 && quiz3>=50;

let today=new Date();
let year=today.getFullYear();
let month=today.getMonth()+1;
let day=today.getDate();

let msg=`
Name:${fullName}
Course:${course}
Total score:${total} 
Average score:${roundAverage}
Highest score:${highScore}
Lowest score:${minScore}
Pass:${pass}
Date:${month}/${day}/${year}
`;
console.log(msg);