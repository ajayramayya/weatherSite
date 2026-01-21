function dateFormat(time){
    let date=new Date((time)*1000);
    return date.toLocaleString();
}
let city=document.getElementById("cityName");
let temp=document.getElementById("temper");
let des=document.getElementById("des");
let date=document.getElementById("date");
let time=document.getElementById("time");
let humi=document.getElementById("humi");
let pre=document.getElementById("pre");
let feel=document.getElementById("feel");
let visi=document.getElementById("visi");
let sunRise=document.getElementById("sunRise");
let sunSet=document.getElementById("sunSet");
let co=document.getElementById("co");
let so=document.getElementById("so");
let o=document.getElementById("o");
let no=document.getElementById("no");
let nineAmDiv=document.getElementById("nineAm");
let twelePmDiv=document.getElementById("twelePm");
let threePmDiv=document.getElementById("threePm");
let sixPmDiv=document.getElementById("sixPm");
let ninePmDiv=document.getElementById("ninePm");
let nineAmPara=document.getElementById("nineAmChange");
let twelePmpara=document.getElementById("twelePmChange");
let threePmpara=document.getElementById("threePmChange");
let sixPmPara=document.getElementById("sixPmChange");
let ninePmPara=document.getElementById("ninePmChange");

function airIndex(lat,lon,date){
    fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=796e50d553b12bd29c842142f5e80dc6`)
    .then((response)=> response.json())
    .then((data)=>{
        co.textContent=`${data.list[0].components.co}`;
        so.textContent=`${data.list[0].components.so2}`;
        o.textContent=`${data.list[0].components.o3}`;
        no.textContent=`${data.list[0].components.no2}`;
        todayLine(lat,lon,date);
    })
}
function search(){
    let userInputEle=document.getElementById("userInput");
    let userInput=userInputEle.value;
    if(userInput.length===0){
        alert("Enter a City Name");
        return;
    }
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${userInput}&appid=796e50d553b12bd29c842142f5e80dc6&units=metric`)
    .then((response)=> response.json())
    .then((data)=>{
        // console.log(data);
        city.textContent=`${data.name}`;
        temp.textContent=`${data.main.temp}`;
        des.textContent=`${data.weather[0].description}`;
        let dateTime=dateFormat(data.dt);
        let properDateTime=dateTime.split(",");
        date.textContent=`${properDateTime[0]}`;
        time.textContent=`${properDateTime[1]}`;
        humi.textContent=`${data.main.humidity}`;
        pre.textContent=`${data.main.pressure}`;
        feel.textContent=`${data.main.feels_like}`;
        visi.textContent=`${data.visibility}`;
        let morng=dateFormat(data.sys.sunrise);
        let eveng=dateFormat(data.sys.sunset);
        let propersuntime=morng.split(",");
        let propermoontime=eveng.split(",");
        sunRise.textContent=`${propersuntime[1]}`;
        sunSet.textContent=`${propermoontime[1]}`;
        airIndex(data.coord.lat,data.coord.lon,properDateTime[0]);
    }).catch((error)=>{
        alert("Please Enter a valid  City Name");
    })
}

function giveDay(day){
    let ret;
    switch(day){
        case 0:
            ret="Sunday";
            break;
        case 1:
            ret="Monday";
            break;
        case 2:
            ret="Tuesday";
            break;
        case 3:
            ret="Wednesday";
            break;
        case 4:
            ret="Thursday";
            break;
        case 5:
            ret="Friday";
            break;
        case 6:
            ret="Saturday";
            break;
        default:
            let res=day-7;
            ret=giveDay((res));
            break;
    }
    return ret;
}

function todayLine(lat,lon,date){
    fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=796e50d553b12bd29c842142f5e80dc6&units=metric`)
    .then((res)=> res.json())
    .then((data)=>{
        let days=data.list;
        let daysArray=[];
        let timeArray=[];
        let futuredates=[];
        let futuretemps=[];
        let date=new Date()
        let todayDate=date.getDate();
        let day=date.getDay();
        for(let i of days){
            let date=i.dt_txt.split(" ")
            if(date[0].endsWith(todayDate)){
                daysArray.push(i.main.temp);
                timeArray.push(date[1].slice(0,2));
            }
        }
        // console.log(daysArray);
        // console.log(timeArray);
        let rotate=[nineAmDiv,twelePmDiv,threePmDiv,sixPmDiv,ninePmDiv];
        rotate.filter((each)=> each.classList.add("hide"));
        if(timeArray.includes("09")){
            nineAmDiv.classList.remove("hide");
            let index=timeArray.indexOf("09");
            nineAmPara.textContent=`${daysArray[index]}`;
        }
        if(timeArray.includes("12")){
            twelePmDiv.classList.remove("hide");
            let index=timeArray.indexOf("12");
            twelePmpara.textContent=`${daysArray[index]}`;
        }
        if(timeArray.includes("15")){
            threePmDiv.classList.remove("hide");
            let index=timeArray.indexOf("15");
            threePmpara.textContent=`${daysArray[index]}`;
        }
        if(timeArray.includes("18")){
            sixPmDiv.classList.remove("hide");
            let index=timeArray.indexOf("18");
            sixPmPara.textContent=`${daysArray[index]}`;
        }
        if(timeArray.includes("21")){
            ninePmDiv.classList.remove("hide");
            let index=timeArray.indexOf("21");
            ninePmPara.textContent=`${daysArray[index]}`;
        }
        for(let i of days){
            let date=i.dt_txt.split(" ")
            if(!(date[0].endsWith(todayDate)) && (date[1].startsWith("09"))){
                futuredates.push(date[0]);
                futuretemps.push(i.main.temp);
            }
        }
        console.log(futuredates);
        console.log(futuretemps);
        document.getElementById("degreeOne").textContent=futuretemps[0];
        document.getElementById("dateOne").textContent=futuredates[0];
        document.getElementById("dayOne").textContent=`${giveDay((day+1))}`;

        document.getElementById("degreeTwo").textContent=futuretemps[1];
        document.getElementById("dateTwo").textContent=futuredates[1];
        document.getElementById("dayTwo").textContent=giveDay((day+2));

        document.getElementById("degreeThree").textContent=futuretemps[2];
        document.getElementById("dateThree").textContent=futuredates[2];
        document.getElementById("dayThree").textContent=giveDay((day+3));

        document.getElementById("degreeFour").textContent=futuretemps[3];
        document.getElementById("dateFour").textContent=futuredates[3];
        document.getElementById("dayFour").textContent=giveDay((day+4));

        document.getElementById("degreeFive").textContent=futuretemps[4];
        document.getElementById("dateFive").textContent=futuredates[4];
        document.getElementById("dayFive").textContent=giveDay((day+5));

    });
}


// fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=17.0488&lon=82.1704&appid=796e50d553b12bd29c842142f5e80dc6&units=metric`)
// .then((res)=> res.json())
// .then((data)=>{
//     console.log(data);
// });


