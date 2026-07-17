/* ==========================================================================
   MENU DATA SOURCE (CORS-Safe Inline Database)
   ========================================================================== */
const menuData = {
  "categories": [
    {
      "name": "Main Course",
      "items": [
        {"name": "Dal Tadka", "type": "veg", "price": 249},
        {"name": "Dal Makhani", "type": "veg", "price": 299},
        {"name": "Mushroom Do Pyaza", "type": "veg", "price": 349},
        {"name": "Mushroom Taka Tak", "type": "veg", "price": 349},
        {"name": "Paneer Bhurji", "type": "veg", "price": 349},
        {"name": "Paneer Lababdar", "type": "veg", "price": 399},
        {"name": "Paneer Butter Masala", "type": "veg", "price": 399},
        {"name": "Kadai Paneer", "type": "veg", "price": 399},
        {"name": "Paneer Taka Tak", "type": "veg", "price": 399},
        {"name": "Butter Chicken", "type": "non-veg", "price": 499},
        {"name": "Rara Chicken", "type": "non-veg", "price": 499},
        {"name": "Kadai Chicken", "type": "non-veg", "price": 499},
        {"name": "Chicken Tikka Masala", "type": "non-veg", "price": 499},
        {"name": "Chicken Curry (Homestyle)", "type": "non-veg", "price": 499},
        {"name": "Fish Curry", "type": "non-veg", "price": 599},
        {"name": "Tomato Fish", "type": "non-veg", "price": 599},
        {"name": "Jeera Rice", "type": "veg", "price": 199},
        {"name": "Plain Roti", "type": "veg", "price": 20},
        {"name": "Butter Roti", "type": "veg", "price": 40},
        {"name": "Butter Naan", "type": "veg", "price": 60},
        {"name": "Garlic Naan", "type": "veg", "price": 80},
        {"name": "Lachha Parantha", "type": "veg", "price": 80},
        {"name": "Keema Naan (with Gravy)", "type": "non-veg", "price": 249},
        {"name": "Pineapple Raita", "type": "veg", "price": 149},
        {"name": "Mix Raita", "type": "veg", "price": 199},
        {"name": "Plain Papad", "type": "veg", "price": 49},
        {"name": "Masala Papad", "type": "veg", "price": 99}
      ]
    },
    {
      "name": "Desserts",
      "items": [
        {
          "name": "Coppetta Caramello", 
          "type": "veg", 
          "price": 249, 
          "description": "Chocolate vanilla ice cream, whipped cream. Garnishing with peanuts and Caramel."
        },
        {
          "name": "Ecstasy Sundae", 
          "type": "veg", 
          "price": 269, 
          "description": "Truffle Pastry, Vanilla Ice Cream. Garnishing with Choco Chip and Chocolate Dressing."
        }
      ]
    },
    {
      "name": "Beverages & Drinks",
      "items": [
        {
          "name": "Classic Mojito", 
          "type": "beverage", 
          "price": 149, 
          "description": "Fresh Mint Leaves, Lemon Chunks, Fresh Lime Juice, Sugar Syrup, Top Up with Sparkling Soda"
        },
        {
          "name": "Watermelon & Basil Mojito", 
          "type": "beverage", 
          "price": 199, 
          "description": "Fresh Watermelon Chunks, Fresh Mint Leaves, Fresh Lime Juice, Sugar Syrup, Top Up with Sparkling Soda"
        },
        {
          "name": "Green Apple Mojito", 
          "type": "beverage", 
          "price": 199, 
          "description": "Fresh Green Apple Chunks, Fresh Mint Leaves, Fresh Lime Juice, Sugar Syrup, Top Up with Sparkling Soda"
        },
        {
          "name": "Strawberry Mojito", 
          "type": "beverage", 
          "price": 199, 
          "description": "Fresh Strawberry Puree, Fresh Mint Leaves, Fresh Lime Juice, Sugar Syrup, Top Up with Sparkling Soda"
        },
        {
          "name": "Cranberry Mojito", 
          "type": "beverage", 
          "price": 199, 
          "description": "Cranberry Puree, Fresh Mint Leaves, Fresh Lime Juice, Sugar Syrup, Top Up with Sparkling Soda"
        },
        {
          "name": "Orange Mojito", 
          "type": "beverage", 
          "price": 199, 
          "description": "California Orange Chunks, Fresh Mint Leaves, Fresh Lime Juice, Sugar Syrup, Top Up with Sparkling Soda"
        },
        {
          "name": "Mix Berry Mojito", 
          "type": "beverage", 
          "price": 199, 
          "description": "Combination of imported Berry and Mint"
        },
        {"name": "Blueberry Smoothie", "type": "beverage", "price": 199},
        {"name": "Strawberry Smoothie", "type": "beverage", "price": 199},
        {"name": "Mango Smoothie", "type": "beverage", "price": 199},
        {"name": "Pineapple & Coconut Smoothie", "type": "beverage", "price": 199},
        {"name": "Green Apple & Ginger Smoothie", "type": "beverage", "price": 199},
        {"name": "Cranberry & Banana Smoothie", "type": "beverage", "price": 199},
        {"name": "Pineapple & Passion Smoothie", "type": "beverage", "price": 199},
        {"name": "Masala Tea", "type": "beverage", "price": null},
        {"name": "Pure Green Tea", "type": "beverage", "price": null},
        {"name": "Earl Grey Tea", "type": "beverage", "price": null},
        {"name": "Lemon Tea", "type": "beverage", "price": null},
        {"name": "English Breakfast Tea", "type": "beverage", "price": null},
        {"name": "Green Tea Lemon", "type": "beverage", "price": null},
        {"name": "Green Tea Lemon & Honey", "type": "beverage", "price": null},
        {"name": "Green Tea Jasmine", "type": "beverage", "price": null},
        {"name": "Pure Peppermint", "type": "beverage", "price": null},
        {
          "name": "Black Currant Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Black Currant Crush, Milk, Vanilla Ice-cream"
        },
        {
          "name": "Strawberry N Marshmallow Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Strawberry Puree, Marshmallow, Milk, Vanilla Ice-cream"
        },
        {
          "name": "Fruity Pebbles Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Cocktail Jelly's, Pineapple Cake, Milk, Vanilla Ice-cream"
        },
        {
          "name": "Creamy Caramel Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Caramel Sauce, Milk, Vanilla Ice-cream"
        },
        {
          "name": "Butterscotch Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Butterscotch Cream, Milk, Vanilla Ice-cream"
        },
        {
          "name": "Bubblegum Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Vanilla Ice-cream, Milk, Bubblegum"
        },
        {
          "name": "Cookie & Cream Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Choco Chips Cookie, Milk, Vanilla Ice-cream, Belgian Chocolate Syrup"
        },
        {
          "name": "Kit Kat Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Kit Kats, Belgian Chocolate Syrup, Coffee, Milk, Chocolate Ice-cream"
        },
        {
          "name": "Alphonso Mango Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Mango Puree, Milk, Dry Fruit Ice-cream, Sugar (Optional)"
        },
        {
          "name": "Oreo Cheese Cake Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Oreo, Chocolate Wafer, Milk, Chocolate Ice-cream"
        },
        {
          "name": "Red Velvet Shake", 
          "type": "beverage", 
          "price": 229, 
          "description": "Red Velvet Cake, Cocktail Jelly, Milk, Vanilla Ice-cream"
        },
        {
          "name": "Belgian Biscoff Shake", 
          "type": "beverage", 
          "price": 249, 
          "description": "Lotus Biscoff, Biscoff Spreads, Milk, Vanilla Ice-cream"
        },
        {
          "name": "Caramel Popcorn Shake", 
          "type": "beverage", 
          "price": 249, 
          "description": "Ice cream, Milk, Caramel Syrup, Popcorn Syrup. Topping with whipped cream and Caramel Popcorn."
        },
        {
          "name": "Shake-A-Shahi", 
          "type": "beverage", 
          "price": 249, 
          "description": "Ice cream, Saffron, Rose, Coconut Milk. Topping with vanilla scoop and garnished with dry fruits."
        },
        {"name": "Coke Can", "type": "beverage", "price": 70},
        {"name": "Fresh Lime (Soda & Water)", "type": "beverage", "price": 119},
        {"name": "Peach Ice Tea", "type": "beverage", "price": 119}
      ]
    },
    {
      "name": "Wraps",
      "items": [
        {"name": "Classic Veg Wrap", "type": "veg", "price": 149},
        {"name": "Veg Delight Wrap", "type": "veg", "price": 159},
        {"name": "Healthy Falafel Wrap", "type": "veg", "price": 189},
        {"name": "BBQ Cottage Cheese Wrap", "type": "veg", "price": 199},
        {"name": "Saute Veggie Wrap", "type": "veg", "price": 189},
        {"name": "Crispy Chicken Wrap", "type": "non-veg", "price": 169},
        {"name": "Grilled Chicken Wrap", "type": "non-veg", "price": 189},
        {"name": "Peri Peri Chicken Wrap", "type": "non-veg", "price": 189},
        {"name": "Chicken Teriyaki Wrap", "type": "non-veg", "price": 199},
        {"name": "BBQ Chicken Wrap", "type": "non-veg", "price": 199},
        {"name": "Chicken Lover Wrap", "type": "non-veg", "price": 199},
        {"name": "Tuna Fish Wrap (Special)", "type": "non-veg", "price": 299}
      ]
    },
    {
      "name": "Churros & Waffles",
      "items": [
        {"name": "Nutella Churros (8 Pcs)", "type": "veg", "price": 249},
        {"name": "Dark Chocolate Churros (8 Pcs)", "type": "veg", "price": 249},
        {"name": "Milk Chocolate Churros (8 Pcs)", "type": "veg", "price": 249},
        {"name": "White Chocolate Churros (8 Pcs)", "type": "veg", "price": 249},
        {"name": "Cinnamon Churros (8 Pcs)", "type": "veg", "price": 249},
        {"name": "Classic Pancake (Maple Syrup) 3 Pcs", "type": "veg", "price": 249},
        {"name": "Classic Waffle", "type": "veg", "price": 249},
        {"name": "KitKat Waffle", "type": "veg", "price": 249},
        {"name": "Nutella Waffle", "type": "veg", "price": 249},
        {"name": "Nutella Crepes (3 Pcs)", "type": "veg", "price": 249}
      ]
    },
    {
      "name": "Pasta",
      "items": [
        {
          "name": "Spaghettis Pasta", 
          "type": "custom", 
          "price": {"veg": 229, "non-veg": 269}, 
          "description": "Olives, Capsicum, Mushroom"
        },
        {"name": "Aglio-Olio Pasta", "type": "custom", "price": {"veg": 229, "non-veg": 269}},
        {
          "name": "Baked Pasta", 
          "type": "custom", 
          "price": {"veg": 269, "non-veg": 359}, 
          "description": "White Sauce, Parmesan Cheese, Cream Fresh"
        },
        {
          "name": "Alfredo Pasta", 
          "type": "custom", 
          "price": {"veg": 299, "non-veg": 359}, 
          "description": "Mushroom Button, Cream, Parmesan Cheese, White Sauce"
        },
        {
          "name": "Rose Pasta", 
          "type": "custom", 
          "price": {"veg": 299, "non-veg": 399}, 
          "description": "All Veggies, Cream Fresh, Basil, White & Red Rose"
        },
        {
          "name": "Fusilli Pasta", 
          "type": "custom", 
          "price": {"veg": 299, "non-veg": 359}, 
          "description": "Parmesan, Cheese, Garlic Bread, Cream"
        },
        {
          "name": "Pasta Arrabiata", 
          "type": "custom", 
          "price": {"veg": 299, "non-veg": 399}, 
          "description": "Bell pepper, Onion, Jalapeno, Parmesan"
        },
        {
          "name": "Pesto Pasta", 
          "type": "custom", 
          "price": {"veg": 299, "non-veg": 499}, 
          "description": "Fresh Basil, Cream, Cherry Tomato, White Sauce, Parmesan Cheese"
        },
        {
          "name": "Pomo Dosa Pasta", 
          "type": "veg", 
          "price": 349, 
          "description": "Sundried Tomato, Olive, Cream"
        }
      ]
    },
    {
      "name": "Omelettes",
      "items": [
        {"name": "Masala Omelette", "type": "non-veg", "price": 149},
        {"name": "Scrambled Egg", "type": "non-veg", "price": 149},
        {"name": "Smoked Omelette", "type": "non-veg", "price": 199},
        {"name": "Onion Omelette", "type": "non-veg", "price": 149},
        {"name": "Sunny Side Up", "type": "non-veg", "price": 149},
        {"name": "Mushroom Cheese Omelette", "type": "non-veg", "price": 199},
        {"name": "Plain Omelette", "type": "non-veg", "price": 149}
      ]
    },
    {
      "name": "Chinese",
      "items": [
        {"name": "Fried Rice", "type": "custom", "price": null},
        {"name": "Hakka Noodles", "type": "custom", "price": null},
        {"name": "Veg Chilli Garlic Noodles", "type": "veg", "price": null},
        {"name": "Hong Kong Paneer", "type": "veg", "price": null},
        {"name": "Corn Salt Pepper", "type": "veg", "price": null},
        {"name": "Honey Chilli Potato", "type": "veg", "price": null},
        {"name": "Singapore Noodles", "type": "custom", "price": null},
        {"name": "Honey Chilli Mushroom", "type": "veg", "price": null},
        {"name": "Veg Manchurian", "type": "veg", "price": null},
        {"name": "Veg Crispy", "type": "veg", "price": null},
        {"name": "Tangy Schezwan Mushroom", "type": "veg", "price": null},
        {"name": "Cheese Chilli", "type": "veg", "price": null},
        {"name": "Crispy Chicken", "type": "non-veg", "price": null},
        {"name": "Chilli Chicken", "type": "non-veg", "price": null},
        {"name": "Hot Garlic Sauce Chicken", "type": "non-veg", "price": null},
        {"name": "Hong Kong Chicken", "type": "non-veg", "price": null},
        {"name": "Chicken 65", "type": "non-veg", "price": null},
        {"name": "Chicken Lollipop (6 Pcs)", "type": "non-veg", "price": null},
        {"name": "Chopsuey (Vegetable/Chicken)", "type": "custom", "price": null},
        {"name": "Chinese Chopsuey", "type": "custom", "price": null},
        {"name": "Dim Sum (6 Pcs)", "type": "custom", "price": null},
        {"name": "Red Thai Gravy", "type": "custom", "price": null},
        {"name": "Green Thai Gravy", "type": "custom", "price": null}
      ]
    },
    {
      "name": "Indian Tandoori Starters",
      "items": [
        {"name": "Stuff Mushroom Tikka", "type": "veg", "price": 389},
        {"name": "Paneer Tikka", "type": "veg", "price": 349},
        {"name": "Achari Paneer Tikka", "type": "veg", "price": 369},
        {"name": "Hari Mirch Paneer Tikka", "type": "veg", "price": 349},
        {"name": "Malai Paneer Tikka", "type": "veg", "price": 389},
        {"name": "Corn Seekh Kebab", "type": "veg", "price": 319},
        {"name": "Malai Broccoli", "type": "veg", "price": 399},
        {"name": "Veg Platter", "type": "veg", "price": 599},
        {"name": "Chicken Tikka", "type": "non-veg", "price": 349},
        {"name": "Chicken Malai Tikka", "type": "non-veg", "price": 399},
        {"name": "Chicken Kali Mirch Tikka", "type": "non-veg", "price": 399},
        {"name": "Chicken Haryali Tikka", "type": "non-veg", "price": 399},
        {"name": "Lemon Chicken", "type": "non-veg", "price": 399},
        {"name": "Chicken Seekh Kebab", "type": "non-veg", "price": 499},
        {"name": "Amritsar Fish", "type": "non-veg", "price": 599},
        {"name": "Fish Tikka", "type": "non-veg", "price": 599},
        {"name": "Non Veg Platter", "type": "non-veg", "price": 799}
      ]
    },
    {
      "name": "Pizzas",
      "items": [
        {
          "name": "Margherita Pizza Single Cheese", 
          "type": "veg", 
          "price": {"medium": 279, "large": 439}, 
          "description": "Homemade Base, Cherry Tomato, Basil & Mozzarella Cheese. Prepared with organic flour."
        },
        {
          "name": "Lover Pizza", 
          "type": "veg", 
          "price": {"medium": 299, "large": 519}, 
          "description": "Cheddar Cheese, Parmesan Cheese, Amul Cheese, Feta Cheese. Prepared with organic flour."
        },
        {
          "name": "Corn Pizza Corn and Cottage Cheese", 
          "type": "veg", 
          "price": {"medium": 279, "large": 459}, 
          "description": "Corn, Cottage Cheese. Prepared with organic flour."
        },
        {
          "name": "Evening Garden Pizza", 
          "type": "veg", 
          "price": {"medium": 399, "large": 499}, 
          "description": "Onion, Tomato, Zucchini, Peppers, Mushroom Cooked. Prepared with organic flour."
        },
        {
          "name": "Veg Farm House Pizza", 
          "type": "veg", 
          "price": {"medium": 399, "large": 559}, 
          "description": "Onion, Zucchini, Mix Capsicum, Jalapeno, Mushroom, Paneer. Prepared with organic flour."
        },
        {
          "name": "BBQ Cottage Cheese Pizza", 
          "type": "veg", 
          "price": {"medium": 419, "large": 489}, 
          "description": "Bell Peppers, Onion & Paneer. Prepared with organic flour."
        },
        {
          "name": "Bakers Deluxe Supreme Pizza", 
          "type": "veg", 
          "price": {"medium": 479, "large": 489}, 
          "description": "Onion, Zucchini, Mix Capsicum, Baby Corn, Jalapeno, Mushroom, Pineapple, Paneer. Prepared with organic flour."
        },
        {
          "name": "Paneer Makhani Pizza Veg", 
          "type": "veg", 
          "price": {"medium": 479, "large": 489}, 
          "description": "Prepared with organic flour."
        },
        {
          "name": "Capricciosa Pizza", 
          "type": "non-veg", 
          "price": {"medium": 399, "large": 580}, 
          "description": "Napolitana Sauce, Cheese, Pepperoni, Onion, Capsicum, Olives. Prepared with organic flour."
        },
        {
          "name": "Chicken Tikka Pizza", 
          "type": "non-veg", 
          "price": {"medium": 419, "large": 649}, 
          "description": "Onion, Capsicum, Fresh Tomato, Roasted Chicken. Prepared with organic flour."
        },
        {
          "name": "BBQ Chicken Pizza", 
          "type": "non-veg", 
          "price": {"medium": 399, "large": 619}, 
          "description": "Cheese, Onion, Capsicum, Pineapple, Jalapenos, Roasted Chicken and BBQ Sauce. Prepared with organic flour."
        },
        {
          "name": "Chicken Lover Pizza", 
          "type": "non-veg", 
          "price": {"medium": 459, "large": 649}, 
          "description": "Napolitana Sauce, Pepperoni, Sausage, Peri-Peri and BBQ Sauce. Prepared with organic flour."
        },
        {
          "name": "Bakers Deluxe Pizza", 
          "type": "non-veg", 
          "price": {"medium": 489, "large": 649}, 
          "description": "Mushroom, Onion, Capsicum, Jalapenos, Pineapple, Roasted Chicken. Prepared with organic flour."
        },
        {
          "name": "Pepperoni Pizza", 
          "type": "non-veg", 
          "price": {"medium": 539, "large": 649}, 
          "description": "Chicken Salami and Red Pepper Pepperoni. Prepared with organic flour."
        },
        {
          "name": "Exotic Pizza", 
          "type": "non-veg", 
          "price": {"medium": 599, "large": 649}, 
          "description": "Prepared with organic flour."
        },
        {
          "name": "Butter Chicken Pizza", 
          "type": "non-veg", 
          "price": {"medium": 599, "large": 649}, 
          "description": "Chicken / Bell Pepper. Prepared with organic flour."
        }
      ]
    },
    {
      "name": "Sizzlers",
      "items": [
        {"name": "Veg Steak Sizzler", "type": "veg", "price": 499},
        {"name": "Chinese Sizzler", "type": "custom", "price": {"veg": 499, "non-veg": 599}},
        {"name": "Paneer Steak Sizzler", "type": "veg", "price": 599},
        {"name": "Cottage Cheese Shashlik Sizzler", "type": "veg", "price": 599},
        {"name": "Stuff Cheese Sizzler", "type": "veg", "price": 599},
        {"name": "Grilled Chicken Sizzler", "type": "non-veg", "price": 699},
        {"name": "BBQ Chicken Sizzler", "type": "non-veg", "price": 699},
        {"name": "Stuff Chicken Sizzler", "type": "non-veg", "price": 699}
      ]
    },
    {
      "name": "Burgers",
      "items": [
        {"name": "Classic Aloo Patty Burger", "type": "veg", "price": 99},
        {"name": "Double Patty Burger", "type": "veg", "price": 189},
        {"name": "Cheesy Patty Burger", "type": "veg", "price": 149},
        {"name": "Crunchy Paneer Burger", "type": "veg", "price": 169},
        {"name": "Chicken Peri Peri Burger", "type": "non-veg", "price": 179},
        {"name": "Mexican Chicken Burger", "type": "non-veg", "price": 229},
        {"name": "Juicy Grilled Chicken Burger", "type": "non-veg", "price": 229},
        {"name": "Butter Chicken Burger", "type": "non-veg", "price": 249},
        {"name": "Crispy Chicken Cheese Burger", "type": "non-veg", "price": 249},
        {"name": "KFC Chicken Burger", "type": "non-veg", "price": 249},
        {"name": "Chicken Double Decker Burger", "type": "non-veg", "price": 299}
      ]
    },
    {
      "name": "Sandwiches",
      "items": [
        {"name": "Veg Grilled Sandwich", "type": "veg", "price": 169},
        {"name": "Spinach Corn Sandwich", "type": "veg", "price": 189},
        {"name": "Paneer Crunch Sandwich", "type": "veg", "price": 219},
        {"name": "Club Grilled Sandwich", "type": "veg", "price": 229},
        {"name": "Paneer Tikka Sandwich", "type": "veg", "price": 269},
        {"name": "Roast Vegetable Cheese Sandwich", "type": "veg", "price": 249},
        {"name": "Grilled Chicken Sandwich", "type": "non-veg", "price": 219},
        {"name": "Peri Peri Sandwich (Spicy)", "type": "non-veg", "price": 249},
        {"name": "BBQ Chicken Sandwich", "type": "non-veg", "price": 279},
        {"name": "Chicken Lover Sandwich", "type": "non-veg", "price": 279},
        {"name": "Butter Chicken Sandwich", "type": "non-veg", "price": 299},
        {"name": "Chef Special's Sandwich", "type": "non-veg", "price": 299}
      ]
    },
    {
      "name": "Tacos",
      "items": [
        {"name": "Cheese Tacos", "type": "veg", "price": 359},
        {"name": "Mexican Tacos", "type": "veg", "price": 359},
        {"name": "Chicken Hell Tacos", "type": "non-veg", "price": 359},
        {"name": "Chicken Ting Tong", "type": "non-veg", "price": 359},
        {"name": "BBQ Hell Tacos", "type": "non-veg", "price": 359}
      ]
    },
    {
      "name": "Fries",
      "items": [
        {"name": "French Fries", "type": "veg", "price": 129},
        {"name": "Potato Wedges", "type": "veg", "price": 199},
        {"name": "Masala Fries", "type": "veg", "price": 159},
        {"name": "Peri Peri Fries", "type": "veg", "price": 189},
        {"name": "Loaded Fries", "type": "veg", "price": 189},
        {"name": "Loaded Baked Fries", "type": "veg", "price": 199}
      ]
    },
    {
      "name": "Soups & Starters",
      "items": [
        {"name": "Manchow Soup", "type": "custom", "price": {"veg": 129, "non-veg": 149}},
        {"name": "Veg Clear Soup", "type": "custom", "price": {"veg": 129, "non-veg": 159}},
        {"name": "Sweet Corn Soup", "type": "veg", "price": 129},
        {"name": "Tomato Basil Soup", "type": "veg", "price": 149},
        {"name": "Hot N Sour Soup", "type": "custom", "price": {"veg": 149, "non-veg": 189}},
        {"name": "Mushroom Cappuccino Soup", "type": "veg", "price": 159},
        {"name": "Spinach Broccoli Soup (Seasonal)", "type": "veg", "price": 159},
        {"name": "Minestrone Soup", "type": "veg", "price": 199},
        {"name": "Cream of Broccoli Soup", "type": "veg", "price": 209},
        {"name": "French Onion Soup", "type": "non-veg", "price": 229},
        {"name": "Cream of Chicken", "type": "non-veg", "price": null},
        {"name": "Mexican Caesar Salad", "type": "custom", "price": {"veg": 199, "non-veg": 249}},
        {"name": "Grilled Chicken Salad", "type": "non-veg", "price": 319},
        {"name": "Chicken Tikka Salad", "type": "non-veg", "price": 319},
        {"name": "Warm Salad", "type": "custom", "price": {"veg": 289, "non-veg": 389}},
        {"name": "Chef's Special Salad", "type": "custom", "price": {"veg": 299, "non-veg": 349}},
        {"name": "Vietnamese Salad", "type": "custom", "price": {"veg": 349, "non-veg": 379}},
        {"name": "Nachos", "type": "custom", "price": {"veg": 299, "non-veg": 349}},
        {"name": "Falafel Roll", "type": "veg", "price": 349},
        {"name": "Hummus with Pita", "type": "veg", "price": 349},
        {"name": "Falafel with Hummus", "type": "veg", "price": 349},
        {
          "name": "Baked Vegetables", 
          "type": "custom", 
          "price": {"veg": 349, "non-veg": 499},
          "description": "Carrot, Beans, Green Peas, Zucchini in Creamy White Sauce"
        },
        {
          "name": "Stroganoff", 
          "type": "custom", 
          "price": {"veg": 349, "non-veg": 499},
          "description": "Rice, Vegetables"
        },
        {
          "name": "Neopolitan Lasagna", 
          "type": "custom", 
          "price": {"veg": 399, "non-veg": 499},
          "description": "Farm Fresh Vegetable Baked in three Layers"
        },
        {
          "name": "Grilled Chicken in Sauce", 
          "type": "non-veg", 
          "price": 499,
          "description": "Herbs Grill Chicken, Saute Veg, Fries. Choose: Brown/Pesto/Peri Peri Sauce"
        },
        {
          "name": "Creamy Pesto Chicken", 
          "type": "non-veg", 
          "price": 499,
          "description": "Grilled Chicken, Pesto Sauce, Saute Veg"
        },
        {"name": "Mexican Platters", "type": "non-veg", "price": 499},
        {
          "name": "Smoked Fish", 
          "type": "non-veg", 
          "price": 599,
          "description": "Soul Smoked Fish, Saute Veg in Butter Lemon Sauce"
        },
        {
          "name": "Fish Lemon Butter Sauce", 
          "type": "non-veg", 
          "price": 699,
          "description": "Soul Grilled Fish, Saute Veg in Lemon Butter Sauce"
        },
        {"name": "Mexican Burrito", "type": "custom", "price": {"veg": 279, "non-veg": 379}},
        {"name": "Corn Cheese Ball", "type": "veg", "price": 249},
        {"name": "Bruschetta Cheese", "type": "veg", "price": 279},
        {"name": "Spinach Cigar Roll", "type": "veg", "price": 299},
        {"name": "Cheese Roll", "type": "veg", "price": 299},
        {"name": "Decker Mushroom", "type": "veg", "price": 299},
        {"name": "Quesadillas", "type": "custom", "price": {"veg": 299, "non-veg": 399}},
        {"name": "Veg Cheese Finger", "type": "veg", "price": 349},
        {"name": "Chicken Nuggets (10 Pcs)", "type": "non-veg", "price": 299},
        {"name": "Fried Wings Chicken", "type": "non-veg", "price": 319},
        {"name": "BBQ Chicken Wings", "type": "non-veg", "price": 349},
        {"name": "Crispy Chicken (8 Pcs)", "type": "non-veg", "price": 399},
        {"name": "KFC Chicken", "type": "non-veg", "price": 389},
        {"name": "Fried Fish", "type": "non-veg", "price": 499}
      ]
    },
    {
      "name": "Baker Sides",
      "items": [
        {"name": "Cheese Garlic Bread", "type": "veg", "price": 129},
        {"name": "Cheese Stuffed Garlic Bread", "type": "veg", "price": 259},
        {"name": "Mushroom Cheese Garlic Bread", "type": "veg", "price": 259},
        {"name": "Peri Peri Chicken Garlic Bread", "type": "non-veg", "price": 279},
        {"name": "Pesto Chicken Garlic Bread", "type": "non-veg", "price": 299},
        {"name": "Chef's Special Garlic Bread", "type": "veg", "price": 349}
      ]
    },
    {
      "name": "Hot Coffee",
      "items": [
        {"name": "Espresso (30ml)", "type": "beverage", "price": 69},
        {"name": "Espresso (60ml)", "type": "beverage", "price": 89},
        {"name": "Americano", "type": "beverage", "price": 99},
        {"name": "Cappuccino", "type": "beverage", "price": 139},
        {"name": "Latte", "type": "beverage", "price": 139},
        {"name": "Flat White", "type": "beverage", "price": 139},
        {"name": "Mochaccino", "type": "beverage", "price": 139},
        {"name": "Mochallate", "type": "beverage", "price": 149},
        {"name": "Hot Chocolate", "type": "beverage", "price": 179},
        {"name": "Cafe Mocha", "type": "beverage", "price": 179},
        {"name": "Cookie Crumble Hot Coffee", "type": "beverage", "price": 179},
        {"name": "White Chocolate Latte", "type": "beverage", "price": 189},
        {"name": "Vietnamese Coffee", "type": "beverage", "price": 189},
        {"name": "Roasted Hazelnut Delight", "type": "beverage", "price": 249},
        {"name": "Golden Latte", "type": "beverage", "price": 249, "description": "Vanilla Milk haldi Espresso"},
        {
          "name": "Salted Caramel Latte", 
          "type": "beverage", 
          "price": 249, 
          "description": "Milk, Salted Caramel. Topped with whipped cream, garnished with Caramel and cookies."
        },
        {"name": "Green Matcha Hot Coffee", "type": "beverage", "price": 249}
      ]
    },
    {
      "name": "Cold Coffee & Frappuccino",
      "items": [
        {"name": "Iced Cafe Americano", "type": "beverage", "price": 149},
        {"name": "Iced Cappuccino", "type": "beverage", "price": 169},
        {"name": "Diet Iced Coffee", "type": "beverage", "price": 169},
        {"name": "Affogato", "type": "beverage", "price": 169, "description": "Ice-cream + Coffee"},
        {"name": "Iced Latte", "type": "beverage", "price": 169},
        {"name": "Cafe Frappe", "type": "beverage", "price": 219},
        {"name": "Choco Frappe", "type": "beverage", "price": 219},
        {"name": "Choco Chip Frappuccino", "type": "beverage", "price": 219},
        {"name": "Choco Crunch Mocha", "type": "beverage", "price": 219},
        {"name": "Vietnamese Frappuccino", "type": "beverage", "price": 249},
        {"name": "Green Matcha Cold Coffee", "type": "beverage", "price": 249}
      ]
    },
    {
      "name": "Mocktails",
      "items": [
        {"name": "Masala Lemonade", "type": "beverage", "price": 149},
        {"name": "Kala Khatta Lemonade", "type": "beverage", "price": 249},
        {"name": "Spicy Mango Mazza", "type": "beverage", "price": 249},
        {"name": "Blue Sky", "type": "beverage", "price": 249},
        {"name": "Blue Lagoon Drink", "type": "beverage", "price": 249},
        {"name": "Passion Fruit Spritzer", "type": "beverage", "price": 249},
        {"name": "Cold Lava", "type": "beverage", "price": 249},
        {"name": "Cinderella", "type": "beverage", "price": 249},
        {"name": "Shirley Temple", "type": "beverage", "price": 249},
        {"name": "Tricoolar", "type": "beverage", "price": 249},
        {"name": "The Grapes Punch", "type": "beverage", "price": 249},
        {"name": "Passion on Fire", "type": "beverage", "price": 249},
        {"name": "Apple in Ice", "type": "beverage", "price": 249},
        {"name": "Cosmo Evening", "type": "beverage", "price": 249},
        {"name": "Season Magic", "type": "beverage", "price": 249},
        {"name": "Elder Flower Spirits", "type": "beverage", "price": 249},
        {"name": "Rose by Another Name", "type": "beverage", "price": 249},
        {"name": "Tropical Berry", "type": "beverage", "price": 249},
        {"name": "Orange Passion", "type": "beverage", "price": 249},
        {"name": "Pina Colada", "type": "beverage", "price": 249},
        {"name": "Pink Ginger", "type": "beverage", "price": 249},
        {"name": "Strawberry Mango Margaritas", "type": "beverage", "price": 249},
        {"name": "Blueberry Cucumber", "type": "beverage", "price": 249},
        {"name": "Blueberry Spirits", "type": "beverage", "price": 249},
        {"name": "Rainbow", "type": "beverage", "price": 249},
        {"name": "Elder Flower Mocktail", "type": "beverage", "price": 249},
        {"name": "Lavender Mojito", "type": "beverage", "price": 249},
        {"name": "Berrylicious", "type": "beverage", "price": 249},
        {"name": "Raspberry Ice Tea", "type": "beverage", "price": 249}
      ]
    }
  ]
};

/* ==========================================================================
   APP STATE
   ========================================================================== */
let activeDiet = 'all'; // 'all', 'veg', 'nonveg'
let searchQuery = '';

/* DOM ELEMENTS */
const menuSearchInput = document.getElementById('menu-search-input');
const clearSearchBtn = document.getElementById('clear-search-btn');
const categoriesScroll = document.getElementById('categories-scroll-wrapper');
const menuContainer = document.getElementById('menu-container');
const emptyState = document.getElementById('empty-state');

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderMenu();
  setupSearch();
  setupScrollTracking();
  lucide.createIcons();
});

/* ==========================================================================
   RENDER CATEGORY SCROLL NAV
   ========================================================================== */
function renderCategories() {
  categoriesScroll.innerHTML = menuData.categories.map((cat, idx) => {
    const slug = getCategorySlug(cat.name);
    return `
      <div class="category-tab ${idx === 0 ? 'active' : ''}" 
           id="tab-${slug}" 
           onclick="scrollToCategory('${slug}')">
        ${cat.name}
      </div>
    `;
  }).join('');
}

function getCategorySlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '-');
}

function scrollToCategory(slug) {
  const element = document.getElementById(`section-${slug}`);
  if (element) {
    const headerOffset = 180; 
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
    
    setActiveTab(slug);
  }
}

function setActiveTab(slug) {
  document.querySelectorAll('.category-tab').forEach(tab => tab.classList.remove('active'));
  const activeTab = document.getElementById(`tab-${slug}`);
  if (activeTab) {
    activeTab.classList.add('active');
    
    const containerRect = categoriesScroll.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    if (tabRect.left < containerRect.left || tabRect.right > containerRect.right) {
      categoriesScroll.scrollTo({
        left: activeTab.offsetLeft - 20,
        behavior: 'smooth'
      });
    }
  }
}

/* ==========================================================================
   RENDER MENU ITEMS GRID
   ========================================================================== */
function renderMenu() {
  let hasItems = false;
  let html = '';

  menuData.categories.forEach(category => {
    const slug = getCategorySlug(category.name);
    
    const filteredItems = category.items.filter(item => {
      // 1. Search Query Filter
      const matchesSearch = searchQuery === '' || 
        item.name.toLowerCase().includes(searchQuery) ||
        (item.description && item.description.toLowerCase().includes(searchQuery));
        
      // 2. Diet Filter
      let matchesDiet = true;
      if (activeDiet === 'veg') {
        matchesDiet = item.type === 'veg' || item.type === 'beverage' || (item.type === 'custom' && item.price && item.price.veg !== undefined);
      } else if (activeDiet === 'nonveg') {
        matchesDiet = item.type === 'non-veg' || (item.type === 'custom' && item.price && item.price['non-veg'] !== undefined);
      }
      
      return matchesSearch && matchesDiet;
    });

    if (filteredItems.length > 0) {
      hasItems = true;
      
      html += `
        <section id="section-${slug}" class="menu-section-container">
          <h2 class="category-section-title">${category.name}</h2>
          <div class="menu-grid">
      `;
      
      filteredItems.forEach(item => {
        html += renderMenuItemCard(item, category.name);
      });
      
      html += `
          </div>
        </section>
      `;
    }
  });

  if (hasItems) {
    menuContainer.innerHTML = html;
    emptyState.style.display = 'none';
  } else {
    menuContainer.innerHTML = '';
    emptyState.style.display = 'block';
  }
  
  lucide.createIcons();
}

/* Card rendering helper (Display only, no cart actions) */
function renderMenuItemCard(item, categoryName) {
  const isMultiPrice = typeof item.price === 'object' && item.price !== null;
  const hasDescription = item.description && item.description.length > 0;
  
  let priceHTML = '';
  let badgeHTML = '';

  if (isMultiPrice) {
    const priceObj = item.price;
    const isVegNonVegSplit = 'veg' in priceObj || 'non-veg' in priceObj;
    
    if (isVegNonVegSplit) {
      const showVeg = (activeDiet === 'all' || activeDiet === 'veg') && priceObj.veg !== undefined && priceObj.veg !== null;
      const showNonVeg = (activeDiet === 'all' || activeDiet === 'nonveg') && priceObj['non-veg'] !== undefined && priceObj['non-veg'] !== null;
      
      let optionsHTML = [];
      if (showVeg) {
        optionsHTML.push(`
          <div class="split-price-item veg-split">
            <div class="veg-symbol" title="Vegetarian"></div>
            <span class="split-label">Veg</span>
            <span class="price-val">₹${priceObj.veg}</span>
          </div>
        `);
      }
      if (showNonVeg) {
        optionsHTML.push(`
          <div class="split-price-item nonveg-split">
            <div class="nonveg-symbol" title="Non-Vegetarian"></div>
            <span class="split-label">Non-Veg</span>
            <span class="price-val">₹${priceObj['non-veg']}</span>
          </div>
        `);
      }
      
      priceHTML = `
        <div class="split-prices-container">
          ${optionsHTML.join('')}
        </div>
      `;
    } else {
      // Size-based pricing (e.g. Medium/Large for pizzas)
      const options = Object.entries(priceObj).filter(([_, val]) => val !== null);
      priceHTML = `
        <div class="size-prices-container">
          ${options.map(([optName, val]) => `
            <div class="size-price-item">
              <span class="size-label">${capitalize(optName)}</span>
              <span class="price-val">₹${val}</span>
            </div>
          `).join('')}
        </div>
      `;
      
      if (item.type === 'veg') {
        badgeHTML = `<div class="badge-container"><div class="veg-symbol" title="Vegetarian"></div></div>`;
      } else if (item.type === 'non-veg') {
        badgeHTML = `<div class="badge-container"><div class="nonveg-symbol" title="Non-Vegetarian"></div></div>`;
      }
    }
  } else {
    // Standard Single Price
    const priceVal = item.price;
    if (priceVal === null) {
      priceHTML = `<span class="no-price-tag">Seasonal Pricing</span>`;
    } else {
      priceHTML = `<span class="price-val">₹${priceVal}</span>`;
    }
    
    if (item.type === 'veg') {
      badgeHTML = `<div class="badge-container"><div class="veg-symbol" title="Vegetarian"></div></div>`;
    } else if (item.type === 'non-veg') {
      badgeHTML = `<div class="badge-container"><div class="nonveg-symbol" title="Non-Vegetarian"></div></div>`;
    }
  }

  const imgUrl = getItemImage(item, categoryName);
  return `
    <div class="menu-card no-actions">
      <div class="menu-card-image">
        <img src="${imgUrl}" alt="${item.name}" loading="lazy">
      </div>
      <div class="menu-card-details">
        <div>
          <h3 class="menu-item-name">${item.name}</h3>
          ${hasDescription ? `<p class="menu-item-description">${item.description}</p>` : `<p style="height: 4px;"></p>`}
        </div>
        <div class="menu-card-bottom">
          ${priceHTML}
        </div>
      </div>
      ${badgeHTML}
    </div>
  `;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getItemImage(item, categoryName) {
  const name = item.name.toLowerCase();
  const category = (categoryName || "").toLowerCase();
  
  // Specific keyword mapping
  if (name.includes("pizza")) {
    return "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("burger")) {
    return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("fries") || name.includes("wedges")) {
    return "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("sandwich")) {
    return "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("taco") || name.includes("ting tong")) {
    return "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("pasta") || name.includes("lasagna") || name.includes("spaghetti") || name.includes("fusilli")) {
    return "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("wrap") || name.includes("roll") || name.includes("pita") || name.includes("falafel")) {
    return "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("omelette") || name.includes("egg") || name.includes("scrambled") || name.includes("sunny side")) {
    return "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("soup")) {
    return "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("salad")) {
    return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("coffee") || name.includes("latte") || name.includes("cappuccino") || name.includes("espresso") || name.includes("americano") || name.includes("mocha") || name.includes("flat white") || name.includes("chocolate")) {
    if (category.includes("cold") || name.includes("cold") || name.includes("iced") || name.includes("frappe")) {
      return "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80";
    }
    return "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("mojito") || name.includes("drink") || name.includes("lemonade") || name.includes("shake") || name.includes("smoothie") || name.includes("colada") || name.includes("coke") || name.includes("tea") || name.includes("punch") || name.includes("sky") || name.includes("lagoon") || name.includes("spritzer") || name.includes("lava") || name.includes("cinderella") || name.includes("temple") || name.includes("magic") || name.includes("spirits") || name.includes("berrylicious")) {
    return "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("waffle") || name.includes("churros") || name.includes("crepes") || name.includes("pancake")) {
    return "https://images.unsplash.com/photo-1562376502-6f769499c886?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("tikka") || name.includes("kebab") || name.includes("broccoli") || name.includes("platter") || name.includes("fish") || name.includes("chicken") || name.includes("dal") || name.includes("paneer") || name.includes("roti") || name.includes("naan") || name.includes("parantha") || name.includes("raita") || name.includes("papad") || name.includes("mushroom do pyaza") || name.includes("mushroom taka tak")) {
    if (category.includes("tandoori") || name.includes("tikka") || name.includes("kebab") || name.includes("amritsar")) {
      return "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=300&q=80";
    }
    return "https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=300&q=80";
  }
  if (name.includes("noodle") || name.includes("manchurian") || name.includes("fried rice") || name.includes("chilli garlic") || name.includes("hong kong") || name.includes("schezwan") || name.includes("lollipop") || name.includes("chopsuey") || name.includes("dim sum") || name.includes("thai")) {
    return "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=300&q=80";
  }
  
  // Category-based mapping fallbacks
  if (category.includes("pizza")) {
    return "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("burger")) {
    return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("dessert") || category.includes("sweet") || category.includes("churros")) {
    return "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("pasta")) {
    return "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("coffee")) {
    return "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("beverage") || category.includes("drink") || category.includes("mocktail")) {
    return "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("omelette")) {
    return "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("wrap")) {
    return "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("chinese")) {
    return "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("starter") || category.includes("sides") || category.includes("soup")) {
    return "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=300&q=80";
  }
  if (category.includes("sizzler")) {
    return "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80";
  }
  
  // Default fallback food image
  return "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=300&q=80";
}

/* ==========================================================================
   SEARCH & FILTERS LOGIC
   ========================================================================== */
function setupSearch() {
  menuSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    if (searchQuery.length > 0) {
      clearSearchBtn.style.display = 'block';
    } else {
      clearSearchBtn.style.display = 'none';
    }
    renderMenu();
  });
  
  clearSearchBtn.addEventListener('click', () => {
    menuSearchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    renderMenu();
  });
}

function filterDiet(diet) {
  activeDiet = diet;
  document.querySelectorAll('.diet-btn').forEach(btn => btn.classList.remove('active'));
  
  if (diet === 'all') {
    document.getElementById('filter-all-btn').classList.add('active');
  } else if (diet === 'veg') {
    document.getElementById('filter-veg-btn').classList.add('active');
  } else if (diet === 'nonveg') {
    document.getElementById('filter-nonveg-btn').classList.add('active');
  }
  
  renderMenu();
}

/* ==========================================================================
   SCROLL POSITION TRACKING FOR ACTIVE TAB CATEGORY HIGHLIGHTING
   ========================================================================== */
function setupScrollTracking() {
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.menu-section-container');
    const scrollPosition = window.scrollY;
    const offset = 220; // threshold trigger offset

    sections.forEach(section => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      
      if (scrollPosition >= top && scrollPosition < bottom) {
        const slug = section.id.replace('section-', '');
        setActiveTab(slug);
      }
    });
  });
}
