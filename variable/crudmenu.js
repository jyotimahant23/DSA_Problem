let input =require("readline-sync");
// let num= input.question("string");
console.log("1,sunday\n 2, monday\n 3, tuesday\n 4, wednesday\n 5,thursday\n 6, friday\n 7, sutrday ");

let day=input.question("Enter the number :-")
if(day==1){
   console.log("Sunday");
   console.log("1.Breakfast \n 2. Lunch \n 3. Dinner");
   let time = input.question("Enter the menu :-");

   if(time == 1){
    console.log("Breakfast");
    console.log("1. poha \n 2. chaumin");
  
   }else if(time==2){
    console.log("Lunch");
    console.log("1,vegbinryani \n 2, chiken biryani\n 3,chhole bhature \n 4,rice dal ")

   }else if(time==3){
    console.log("Diner");
    console.log("1,bread vegetable \n 2,  daal rice potatos bhujiya\n 3, rice fried fish\n   "); 
    
   }

}else if(day==2){
    console.log("Monday");
    console.log("1.Breakfast \n 2. Lunch \n 3. Dinner");
    let time = input.question("Enter the Menu :-");

    if(time==1){
    console.log("Breakfast");
    console.log("1,stuffed Flatbread\n 2,semolina Porridge\n 3,steamed rice cakes")

   }else if(time==2){
    console.log("Lunch");
    console.log("1, kideny bean curry\n 2,chickpea curry \n 3, cottage cheese in greamy gravy");

   }else if(time==3){
    console.log("Diner");
    console.log("1,rice crud ladifinger vegetable\n 2, 	Spinach with cottage cheese\n 3,Rice cooked with cumin seeds ");
    
   }
}else if(day==3){
    console.log("Tuesday");
    console.log("1.Breakfast \n 2. Lunch \n 3. Dinner");
    let time = input.question("Enter the Menu :-");

    if(time==1){
        console.log("Breakfast");
        console.log("1,Banana milk \n 2,chumin \n 3, maggi");
        
    }else if(time==2){
        console.log("Lunch");
        console.log("1,Egg Curry\n 2,Fried Rice\n 3,Veg Biryani ")

    }else if(time==3){
        console.log("Diner");
        console.log("1,Jeera Rice\n 2,Dal Fry\n 3,Mix Veg")
    }
    
    
}else if(day==4){
    console.log("Wednesday");
    console.log("1.Breakfast \n 2. Lunch \n 3. Dinner");
    let time = input.question("Enter the Menu :-");

    if(time==1){
        console.log("Breakfast");
        console.log("1,Waffles\n 2,Tea and toast\n 3, Omelette");
        
    }else if(time==2){
        console.log("Lunch");
        console.log("1,Dal tadka and rice\n 2,Kadhai Paneer\n 3, Lemon Rice");
        
        
    }else if(time==3){
        console.log("Diner");
        console.log("1,Bottle gourd curry\n 2, Fish curry\n 3, chicken biryani");
        
        
    }

}else if(day==5){
    console.log("Thursday");
    console.log("1.Breakfast \n 2. Lunch \n 3. Dinner");
    let time = input.question("Enter the Menu :-");
    
    if(time==1){
        console.log("Breakfast");
        console.log("1. poha \n 2. chaumin");
        
    }else if(time==2){
        console.log("Lunch");
        console.log("1,vegbinryani \n 2, chiken biryani\n 3,chhole bhature \n 4,rice dal ")

    }else if(time==3){
        console.log("Diner");
        console.log("1,bread vegetable \n 2,  daal rice potatos bhujiya\n 3, rice fried fish\n   "); 
    }
}else if(day==6){
    console.log("Friday");
    console.log("1.Breakfast \n 2. Lunch \n 3. Dinner");
    let time = input.question("Enter the Menu :-");

    if(time==1){
        console.log("Breakfast");
        console.log("1,stuffed Flatbread\n 2,semolina Porridge\n 3,steamed rice cakes")

    }else if(time==2){
        console.log("Lunch");
        console.log("1,Egg Curry\n 2,Fried Rice\n 3,Veg Biryani ")

    }else if(time==3){
        console.log("Diner");
        console.log("1,Bottle gourd curry\n 2, Fish curry\n 3, chicken biryani");

    }
}else if(day==7){
    console.log("Friday");
    console.log("1.Breakfast \n 2. Lunch \n 3. Dinner");
    let time = input.question("Enter the Menu :-");

    if(time==1){
        console.log("Breakfast");
        console.log("1,Waffles\n 2,Tea and toast\n 3, Omelette");

    }else if(time==2){
        console.log("Lunch");
        console.log("1,Dal tadka and rice\n 2,Kadhai Paneer\n 3, Lemon Rice");

    }else if(time==3){
        console.log("Diner");
        console.log("1,Bottle gourd curry\n 2, Fish curry\n 3, chicken biryani");

    }

}