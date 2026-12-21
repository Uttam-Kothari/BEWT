const path = require("path");

function checkpath(inputpath){
    if(path.isAbsolute(inputpath)){
        console.log(`${inputpath} is Absolute`)
    }
    else{
        console.log(`${inputpath} is not Absolute`)
    }
}

checkpath("c://users/arjun")
checkpath("/users/arjun")
checkpath("users/arjun")
