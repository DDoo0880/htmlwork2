 // queryseletor는 아이디 클래스 태그를 선택할 수 있지만 처음 태그만 선택된다.
        // li=document.querySelector("header li");
        // console.log(li)

        // document.queryselectorAll은 한개 이상의 모든 태그를 배열(nodelist)로 리턴하는 함수
        lis=document.querySelectorAll("header li")
        console.log(lis)
        /*lis.forEach(element => {
            console.log(element.textContent)
        });*/

        //이벤트 등록 //문자열과 funtion을 입력으로 넣음
        lis.forEach(element => {
            element.addEventListener("click",function(e){ //1.내가 할 사항(li를 클릭할 때
                console.log(element.textContent);  // 2. textContent를 확인하고 
                //console.log(e.target.textContent);
                
                if(element.textContent=="홈"){
                    page="main.html"
                }else if(element.textContent=="로그인"){
                    page="login.html"
                }else if(element.textContent=="게시판"){
                    page="board.html"
                }else if(element.textContent=="회원가입"){
                    page="member.html"
                }

                const xttp=new XMLHttpRequest(); 
                // 3. ajax통신을 이용하여 TextContent의 값과 일치하는 페이지를 확인하고 로드한 후 
                xttp.open("GET","/js/"+page);
                xttp.send();
                xttp.onreadystatechange=function(){
                    //수신했을때 처리
                    const main=document.getElementById("main");
                    // -> responseText의 결과값을 main 태그의 공간에 해당값을 삽입한다.)
                    main.innerHTML= xttp.responseText;
                }
           });
        });
        
        function sendQuestion(){
            const result=document.getElementById("result");
            const question=document.getElementById("question");
            //<textarea></textarea>는 태그를 열고 닫음에도 불구하고 value를 사용한다.
                if (question.value.trim() !==""){
                        //alert("내용이 있네요.");

                        const body={"model": "k-exaone_v2.5","messages": [{"role":"system","content":"당신은 간결하고 정확하게 답변하는 기술 어시스턴트입니다. 답변시 한글로 답변"}
                            ,{"role": "user","content": `${question.value.trim()} 100자 이내 답변`}],
                            "max_tokens": 2048
                            ,"temperature": 0.7
                            };
                            
                            apikey="sk-s7voPvZIzVCvJ1u5ryvF0xXOqLf-HoZvs3LwP2_-7eI"
                            xhttp = new XMLHttpRequest();
                            xhttp.open("POST","http://127.0.0.1:5000/api/chat",true);//proxy 서버에 접속
                            xhttp.setRequestHeader("Authorization", `Bearer ${apikey}`); //이미 proxy서버에 설정함
                            xhttp.setRequestHeader("Content-Type", "application/json");
                            xhttp.send(JSON.stringify(body));
                            xhttp.onload=function(){    //데이터를 받을 때 실행
                                obj=JSON.parse(xhttp.responseText);//parse함수는 객체로 변경해주는 역할을 하며 접근에 편리한 함수임
                                //result.innerText=obj.choices[0]["message"]["content"];
                                result.textContent=obj.choices[0]["message"]["content"];

                            }   

                    } else{
                            alert("내용이 없네요.");
                            question.focus();
                            return;
                        }
    }