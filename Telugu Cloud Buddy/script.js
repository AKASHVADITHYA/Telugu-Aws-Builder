const base=[
["EC2 ante enti?","Virtual Computer on Rent","Storage","Database","Website"],
["S3 deniki use chestharu?","Files Store Cheyadaniki","Computer Run Cheyadaniki","Bill Kattadaniki","Email Pampadaniki"],
["IAM ante enti?","User Permissions Control","Storage Service","Server","Database"],
["Lambda ante enti?","Code Run Without Server","Bucket","Virtual Machine","Network"],
["RDS ante enti?","Managed Database","Storage","Compute","DNS"],
["VPC ante enti?","Private Network in AWS","Public Website","Bucket","User"],
["CloudFront deniki?","Website Fast ga Load Avadaniki","Database","Server","Storage"],
["DynamoDB ante enti?","NoSQL Database","SQL Only","File Storage","Server"],
["AWS lo Region ante enti?","Data Center Area","User Name","Bucket Name","Password"],
["Free Tier ante enti?","Free ga Try Cheyochu","Life Time Free Anni","No Account","Paid Only"]
];
let questions=[];
for(let i=0;i<100;i++){
 let b=base[i%10],opts=[b[1],b[2],b[3],b[4]],correct=opts[0];
 opts.sort(()=>Math.random()-0.5);
 questions.push({q:`Q${i+1}. ${b[0]}`,options:opts,answer:opts.indexOf(correct)});
}
let current=0,score=0,answered={},student="";
function startTest(){
 student=document.getElementById('studentName').value.trim();
 if(!student){alert('Mundu nee peru enter chey bro!');return;}
 document.getElementById('startScreen').classList.add('hidden');
 document.getElementById('quizScreen').classList.remove('hidden');
 document.getElementById('welcome').innerText=`All The Best, ${student}! 💪`;
 load();
}
function load(){
 let item=questions[current];
 document.getElementById('qno').innerText=`Question ${current+1} / 100`;
 document.getElementById('score').innerText=`Score: ${score}`;
 document.getElementById('bar').style.width=(current+1)+'%';
 document.getElementById('question').innerText=item.q;
 document.getElementById('result').innerText='';
 document.getElementById('nextBtn').innerText=current===99?'Finish & Get Certificate 🏆':'Next ➡';
 document.getElementById('options').innerHTML=item.options.map((o,i)=>`<button class="option" onclick="check(${i},this)">${"ABCD"[i]}. ${o}</button>`).join('');
}
function check(i,btn){
 if(answered[current]!==undefined)return;
 answered[current]=i;
 let correct=questions[current].answer;
 document.querySelectorAll('.option')[correct].classList.add('correct');
 if(i===correct){score++;document.getElementById('result').innerText='Correct bro! 🎉';}
 else{btn.classList.add('wrong');document.getElementById('result').innerText='Wrong bro, green de correct 💪';}
 document.getElementById('score').innerText=`Score: ${score}`;
}
function nextQ(){if(current<99){current++;load();}else showCertificate();}
function prevQ(){if(current>0){current--;load();}}
function showCertificate(){
 document.getElementById('quizScreen').classList.add('hidden');
 document.getElementById('certScreen').classList.remove('hidden');
 document.getElementById('certName').innerText=student;
 document.getElementById('certScore').innerText=score+' / 100';
 document.getElementById('certDate').innerText=new Date().toLocaleDateString('en-IN');
 document.getElementById('certId').innerText='TAG-AWS-'+Math.floor(100000+Math.random()*900000);
}