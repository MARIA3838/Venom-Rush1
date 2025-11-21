
 (function () {
  if (localStorage.getItem("venomrush_logged_in") !== "true") {
    window.location.href = "auth.html"; // اسم صفحة تسجيل الدخول
  }

  /* ------------------ Basic Setup ------------------ */
  const APP_NAME = "Venom Rush";
  const HOME_PAGE_IMAGE_URL = "Greensnake.jpg"; // your image filename (you said you'll supply images)

  // ensure app root exists
  let APP_ROOT = document.getElementById('app-root');
  if (!APP_ROOT) {
    APP_ROOT = document.createElement('div');
    APP_ROOT.id = 'app-root';
    document.body.prepend(APP_ROOT);
  }

  let currentView = 'home';
  let currentChallengeId = null;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
    );
  }

const logout = () => {
  localStorage.removeItem("venomrush_logged_in");
  localStorage.removeItem("venomrush_user");
  window.location.href = "auth.html"; 
};
window.logout = logout;
  const getCompletedChallenges = () => {
    try {
      const raw = localStorage.getItem('venomRushCompleted');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  };
  const saveCompletedChallenges = (arr) => {
    try {
      localStorage.setItem('venomRushCompleted', JSON.stringify(arr));
    } catch (e) { console.error(e); }
  };
  const saveChallengeCode = (id, code) => {
    try { localStorage.setItem(`challengeCode_${id}`, code); } catch(e) { console.error(e); }
  };
  const loadChallengeCode = (id) => {
    try { return localStorage.getItem(`challengeCode_${id}`) || ''; } catch(e){ return ''; }
  };

const createNormalizer = (options = {}) => {
  const {
    mode = 'text', // 'text', 'code', 'strict', 'flexible'
    preserveCase = false,
    ...rest
  } = options;

  // Pre-defined configurations for common use cases
  const presets = {
    text: {
      removeAccents: true,
      collapseWhitespace: true,
      normalizeQuotes: true,
      removeExtraLines: true,
      removePunctuation: false
    },
    code: {
      removeAccents: false,
      collapseWhitespace: false,
      normalizeQuotes: false,
      removeExtraLines: false,
      removePunctuation: false,
      preserveCase: true
    },
    strict: {
      removeAccents: true,
      collapseWhitespace: true,
      normalizeQuotes: true,
      removeExtraLines: true,
      removePunctuation: true
    },
    flexible: {
      removeAccents: true,
      collapseWhitespace: true,
      normalizeQuotes: true,
      removeExtraLines: true,
      removePunctuation: false
    }
  };

  const config = { ...presets[mode], ...rest, preserveCase };

  return (s) => {
    if (s == null) return '';
    
    let result = String(s)
      .normalize('NFD')
      .replace(/\r\n/g, '\n');
    
    if (config.removeExtraLines) {
      result = result.replace(/\n\s*\n/g, '\n\n').replace(/\n{3,}/g, '\n\n');
    }
    
    if (config.collapseWhitespace) {
      result = result.replace(/[\t\v\f\r]/g, ' ').replace(/\s+/g, ' ');
    }
    
    if (config.normalizeQuotes) {
      result = result
        .replace(/[“”„″]/g, '"')
        .replace(/[‘’‚′]/g, "'");
    }
    
    if (config.removeAccents) {
      result = result.replace(/[\u0300-\u036f]/g, '');
    }
    
    if (config.removePunctuation) {
      result = result.replace(/[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g, ' ');
      if (config.collapseWhitespace) {
        result = result.replace(/\s+/g, ' ');
      }
    }
    
    result = result.trim();
    
    if (!config.preserveCase) {
      result = result.toLowerCase();
    }
    
    return result;
  };
};


const normalize = createNormalizer();

/* ------------------ Enhanced Challenges Data (30 items) ------------------ */
const allChallenges = [
  { 
    id: 1, 
    name: "Corn Snake (Pantherophis guttatus)", 
    imageUrl: "corn.jpg", 
    pythonConcept: "Basic Output: print()", 
    info: "A docile constrictor often found in fields. It uses stealth and squeezing power to subdue prey.", 
    key: "Use print() to display text. Remember quotes around strings!", 
    problem: "Print the warning sound 'Hiss' to alert nearby creatures.", 
    solution: "print('Hiss')", 
    test_cases: [
      { expected_output: "Hiss" },
      { expected_output: "Hiss", description: "Should output exactly 'Hiss'" }
    ],
    hints: [
      "Use the print() function",
      "Remember to put quotes around the text",
      "Python is case-sensitive - make sure 'Hiss' is capitalized correctly"
    ]
  },
  { 
    id: 2, 
    name: "Garter Snake (Thamnophis sirtalis)", 
    imageUrl: "garter.jpg", 
    pythonConcept: "Variables and Data Types", 
    info: "A quick small snake; scientists track its length in centimeters for research.", 
    key: "Assign values to variables using = and print them without quotes.", 
    problem: "Store the snake's length of 65 cm in a variable called 'length' and print it.", 
    solution: "length = 65\nprint(length)", 
    test_cases: [
      { expected_output: "65" },
      { input: "length = 80", expected_output: "80", description: "Should work with different values" }
    ],
    hints: [
      "Create a variable: variable_name = value",
      "Print variables without quotes",
      "Make sure the variable name matches exactly"
    ]
  },
  { 
    id: 3, 
    name: "Saw-scaled Viper (Echis carinatus)", 
    imageUrl: "saw.jpg", 
    pythonConcept: "Conditionals: if/else", 
    info: "Creates warning sound by rubbing scales. If it's sawing, take immediate action!", 
    key: "Use if/else with proper indentation (4 spaces). Conditions don't need parentheses.", 
    problem: "If sawing = True, print 'Disarm' to indicate danger. Otherwise, print 'Wait' to stand by.", 
    solution: "sawing = True\nif sawing:\n    print('Disarm')\nelse:\n    print('Wait')", 
    test_cases: [
      { input: "sawing = True", expected_output: "Disarm" },
      { input: "sawing = False", expected_output: "Wait", description: "Should handle both cases" }
    ],
    hints: [
      "Use consistent indentation (4 spaces)",
      "The colon : is required after if/else",
      "Boolean values are True and False (capital T and F)"
    ]
  },
  { 
    id: 4, 
    name: "Black Mamba (Dendroaspis polylepis)", 
    imageUrl: "blackmamba.jpg", 
    pythonConcept: "Functions and Return Values", 
    info: "Fast, lethal venom requires precise anti-venom dosage calculation.", 
    key: "Define functions with def, use return to send back values.", 
    problem: "Define a function anti_venom(weight) that calculates dosage as weight * 2.5 ml and returns the result.", 
    solution: "def anti_venom(weight):\n    return weight * 2.5", 
    test_cases: [
      { function_call: "anti_venom(60)", expected_output: "150.0" },
      { function_call: "anti_venom(80)", expected_output: "200.0" },
      { function_call: "anti_venom(100)", expected_output: "250.0", description: "Should handle various weights" }
    ],
    hints: [
      "Start with def function_name(parameter):",
      "Use return to send back the result",
      "Make sure to multiply weight by 2.5"
    ]
  },
  { 
    id: 5, 
    name: "King Cobra (Ophiophagus hannah)", 
    imageUrl: "kingcobra.jpg", 
    pythonConcept: "Loops: for", 
    info: "Longest venomous snake; can strike multiple times in rapid succession.", 
    key: "for loops with range() generate sequences. Use f-strings for embedding variables in strings.", 
    problem: "Print strike warnings from 1 to 5 using a for loop: 'Strike 1', 'Strike 2', etc.", 
    solution: "for i in range(1, 6):\n    print(f'Strike {i}')", 
    test_cases: [
      { expected_output: "Strike 1\nStrike 2\nStrike 3\nStrike 4\nStrike 5" },
      { description: "Should print exactly 5 strikes in sequence" }
    ],
    hints: [
      "range(1, 6) gives numbers 1 through 5",
      "Use f'Strike {i}' to include the number in the string",
      "Don't forget the colon and indentation"
    ]
  },
  { 
    id: 6, 
    name: "Green Anaconda (Eunectes murinus)", 
    imageUrl: "anaconda.jpg", 
    pythonConcept: "Lists", 
    info: "Heavy constrictor; researchers track coil pressure measurements at different points.", 
    key: "Lists use square brackets []. Indexing starts at 0.", 
    problem: "Create a list coils = [10, 20, 30] representing pressure readings and print the second element (index 1).", 
    solution: "coils = [10, 20, 30]\nprint(coils[1])", 
    test_cases: [
      { expected_output: "20" },
      { input: "coils = [5, 15, 25]", expected_output: "15", description: "Should work with different lists" }
    ],
    hints: [
      "List indices start at 0, so index 1 is the second element",
      "Use square brackets for both creating lists and accessing elements",
      "coils[1] accesses the element at position 1"
    ]
  },
  { 
    id: 7, 
    name: "Puff Adder (Bitis arietans)", 
    imageUrl: "puffadder.jpg", 
    pythonConcept: "Dictionaries", 
    info: "Camouflaged viper; field guide stores its traits in key-value pairs.", 
    key: "Dictionaries use curly braces {} with key:value pairs.", 
    problem: "Create a dictionary traits = {'color': 'brown', 'location': 'bush'} and print the location value.", 
    solution: "traits = {'color': 'brown', 'location': 'bush'}\nprint(traits['location'])", 
    test_cases: [
      { expected_output: "bush" },
      { input: "traits = {'color': 'gray', 'location': 'rock'}", expected_output: "rock", description: "Should work with different dictionaries" }
    ],
    hints: [
      "Use curly braces {} to create dictionaries",
      "Access values with dict_name['key']",
      "Keys and values are separated by colons"
    ]
  },
  { 
    id: 8, 
    name: "Gaboon Viper (Bitis gabonica)", 
    imageUrl: "gaboon.jpg", 
    pythonConcept: "List Methods: append()", 
    info: "Large fangs; emergency protocols must be updated quickly as situations evolve.", 
    key: "append() adds items to the end of a list. Use list_name.append(item).", 
    problem: "Start with protocols = ['Dodge', 'Block']. Add 'Run' to the end using append(), then print the updated list.", 
    solution: "protocols = ['Dodge', 'Block']\nprotocols.append('Run')\nprint(protocols)", 
    test_cases: [
      { expected_output: "['Dodge', 'Block', 'Run']" },
      { input: "protocols = ['Watch', 'Alert']", expected_output: "['Watch', 'Alert', 'Run']", description: "Should append to any list" }
    ],
    hints: [
      "append() is a method - use dot notation: list.append(item)",
      "append() modifies the original list",
      "The new item goes inside the parentheses"
    ]
  },
  { 
    id: 9, 
    name: "Inland Taipan (Oxyuranus microlepidotus)", 
    imageUrl: "taipan.jpg", 
    pythonConcept: "String Manipulation", 
    info: "Extremely venomous; requires urgent formatted messages for rapid response.", 
    key: "Use + to concatenate strings, or f-strings for embedding variables.", 
    problem: "Combine the alert prefix 'Urgent: ' with the message 'Taipan Strike!' and print the complete warning.", 
    solution: "msg1 = 'Urgent: '\nmsg2 = 'Taipan Strike!'\nprint(msg1 + msg2)", 
    test_cases: [
      { expected_output: "Urgent: Taipan Strike!" },
      { description: "Should concatenate the two strings exactly" }
    ],
    hints: [
      "Use the + operator to join strings",
      "Make sure both strings have the correct spacing",
      "Variables don't need quotes when using them"
    ]
  },
  { 
    id: 10, 
    name: "Eastern Brown Snake (Pseudonaja textilis)", 
    imageUrl: "ebrown.jpg", 
    pythonConcept: "Boolean Logic: AND/OR", 
    info: "Fast, aggressive; attack probability depends on temperature AND threat level.", 
    key: "Use 'and' to require both conditions, 'or' for either condition.", 
    problem: "If temperature > 30 AND threat level is 'high', print 'Critical'. Otherwise print 'Monitor'.", 
    solution: "temp = 35\nthreat = 'high'\nif temp > 30 and threat == 'high':\n    print('Critical')\nelse:\n    print('Monitor')", 
    test_cases: [
      { input: "temp = 35; threat = 'high'", expected_output: "Critical" },
      { input: "temp = 25; threat = 'high'", expected_output: "Monitor" },
      { input: "temp = 35; threat = 'low'", expected_output: "Monitor", description: "Should require both conditions" }
    ],
    hints: [
      "Use 'and' (not &&) in Python",
      "String comparison uses == with quotes",
      "Both conditions must be True for 'and' to be True"
    ]
  },
  { 
    id: 11, 
    name: "Tiger Snake (Notechis scutatus)", 
    imageUrl: "tiger.jpg", 
    pythonConcept: "Indexing and Slicing", 
    info: "Distinct camouflage bands help researchers identify different venom segments.", 
    key: "Slicing uses [start:end] where start is included, end is excluded.", 
    problem: "venom_seq = [5, 8, 12, 15, 20] represents venom potency levels. Print elements from index 1 to 3 (inclusive).", 
    solution: "venom_seq = [5, 8, 12, 15, 20]\nprint(venom_seq[1:4])", 
    test_cases: [
      { expected_output: "[8, 12, 15]" },
      { input: "venom_seq = [1, 2, 3, 4, 5]", expected_output: "[2, 3, 4]", description: "Should work with different lists" }
    ],
    hints: [
      "Slicing [1:4] includes indices 1, 2, 3",
      "End index is exclusive (not included)",
      "Remember Python uses 0-based indexing"
    ]
  },
  { 
    id: 12, 
    name: "Rattlesnake (Crotalus)", 
    imageUrl: "rattle.jpg", 
    pythonConcept: "While Loops", 
    info: "Rattles to warn before striking - each rattle reduces the warning count.", 
    key: "while loops continue while condition is True. Don't forget to update the counter!", 
    problem: "Start with rattles = 3. Print 'RATTLE' and decrease rattles until it reaches 0.", 
    solution: "rattles = 3\nwhile rattles > 0:\n    print('RATTLE')\n    rattles -= 1", 
    test_cases: [
      { expected_output: "RATTLE\nRATTLE\nRATTLE" },
      { input: "rattles = 2", expected_output: "RATTLE\nRATTLE", description: "Should work with different counts" }
    ],
    hints: [
      "Use while condition: with colon",
      "Update the counter inside the loop",
      "rattles -= 1 decreases rattles by 1"
    ]
  },
  { 
    id: 13, 
    name: "Bushmaster (Lachesis muta)", 
    imageUrl: "bushmaster.jpg", 
    pythonConcept: "Nested Conditionals", 
    info: "Largest American venomous snake; hunts only under specific night conditions.", 
    key: "Nested if statements require careful indentation for each level.", 
    problem: "If is_night is True AND temperature < 25, print 'Ambush'. Otherwise print 'Safe'.", 
    solution: "is_night = True\ntemp = 20\nif is_night:\n    if temp < 25:\n        print('Ambush')\n    else:\n        print('Safe')\nelse:\n    print('Safe')", 
    test_cases: [
      { input: "is_night = True; temp = 20", expected_output: "Ambush" },
      { input: "is_night = True; temp = 30", expected_output: "Safe" },
      { input: "is_night = False; temp = 20", expected_output: "Safe", description: "Should require both conditions" }
    ],
    hints: [
      "Use nested if statements inside the first if",
      "Maintain consistent 4-space indentation for each level",
      "Both conditions must be met for 'Ambush'"
    ]
  },
  { 
    id: 14, 
    name: "Vipera Aspis (Asp Viper)", 
    imageUrl: "aspis.jpg", 
    pythonConcept: "Error Handling: try/except", 
    info: "Erratic attack patterns can cause calculation errors that need safe handling.", 
    key: "try/except catches exceptions. ZeroDivisionError occurs when dividing by zero.", 
    problem: "Wrap result = 10 / 0 in a try block and catch ZeroDivisionError, printing 'Error: Division by Zero'.", 
    solution: "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print('Error: Division by Zero')", 
    test_cases: [
      { expected_output: "Error: Division by Zero" },
      { description: "Should catch the division error gracefully" }
    ],
    hints: [
      "Put dangerous code in the try block",
      "Catch specific exceptions with except ExceptionType:",
      "The error message should match exactly"
    ]
  },
  { 
    id: 15, 
    name: "Boomslang (Dispholidus typus)", 
    imageUrl: "boomslang.jpg", 
    pythonConcept: "Type Conversion", 
    info: "Tree-dwelling rear-fanged snake; altitude data comes as strings that need conversion.", 
    key: "Use int(), float(), str() to convert between types.", 
    problem: "Convert altitude string '42' to integer and add 8, then print the result.", 
    solution: "altitude_str = '42'\naltitude_int = int(altitude_str)\nprint(altitude_int + 8)", 
    test_cases: [
      { expected_output: "50" },
      { input: "altitude_str = '100'", expected_output: "108", description: "Should work with different values" }
    ],
    hints: [
      "Use int() to convert string to integer",
      "Perform arithmetic after conversion",
      "Variables holding numbers don't need quotes"
    ]
  },
  { 
    id: 16, 
    name: "Copperhead (Agkistrodon contortrix)", 
    imageUrl: "copperhead.jpg", 
    pythonConcept: "String Formatting (f-strings)", 
    info: "Perfectly hidden among leaves; precise coordinates must be formatted clearly.", 
    key: "f-strings embed variables in strings using f'text {variable} text'.", 
    problem: "Given x=15 and y=25, print 'Snake at X:15, Y:25' using f-string formatting.", 
    solution: "x = 15\ny = 25\nprint(f'Snake at X:{x}, Y:{y}')", 
    test_cases: [
      { expected_output: "Snake at X:15, Y:25" },
      { input: "x = 10; y = 20", expected_output: "Snake at X:10, Y:20", description: "Should work with different coordinates" }
    ],
    hints: [
      "Start the string with f (f'...')",
      "Put variables inside curly braces {variable}",
      "The f must be lowercase"
    ]
  },
  { 
    id: 17, 
    name: "Coral Snake (Micrurus)", 
    imageUrl: "coral.jpg", 
    pythonConcept: "Logical Operators: NOT", 
    info: "Often mimicked by harmless species; reverse logic helps identify real danger.", 
    key: "not inverts boolean values. Use it to check for False conditions.", 
    problem: "If is_safe_pattern is False, print 'Danger!' using the not operator.", 
    solution: "is_safe_pattern = False\nif not is_safe_pattern:\n    print('Danger!')", 
    test_cases: [
      { input: "is_safe_pattern = False", expected_output: "Danger!" },
      { input: "is_safe_pattern = True", expected_output: "", description: "Should only print when pattern is unsafe" }
    ],
    hints: [
      "not False becomes True",
      "Use not before the condition",
      "The condition runs when not is_safe_pattern is True"
    ]
  },
  { 
    id: 18, 
    name: "Death Adder (Acanthophis antarcticus)", 
    imageUrl: "deathadder.jpg", 
    pythonConcept: "Random Module", 
    info: "Fastest striking snake; uses random timing to surprise prey.", 
    key: "Import random module and use random.choice() or random.randint().", 
    problem: "Simulate a random strike direction: print either 'Left' or 'Right' using random.choice().", 
    solution: "import random\ndirections = ['Left', 'Right']\nprint(random.choice(directions))", 
    test_cases: [
      { description: "Should randomly print either 'Left' or 'Right'" },
      { validation: "random_output", options: ["Left", "Right"] }
    ],
    hints: [
      "First import the random module",
      "Create a list with the two options",
      "Use random.choice(list) to pick randomly"
    ]
  },
  { 
    id: 19, 
    name: "Fer-de-Lance (Bothrops asper)", 
    imageUrl: "ferdelance.jpg", 
    pythonConcept: "List Comprehensions", 
    info: "Aggressive Central American snake; quickly filters temperature data for optimal hunting.", 
    key: "List comprehensions create new lists: [expression for item in list if condition].", 
    problem: "From temps = [20, 32, 25, 40], create hot_temps containing only temperatures > 30 using list comprehension.", 
    solution: "temps = [20, 32, 25, 40]\nhot_temps = [t for t in temps if t > 30]\nprint(hot_temps)", 
    test_cases: [
      { expected_output: "[32, 40]" },
      { input: "temps = [15, 35, 10, 45]", expected_output: "[35, 45]", description: "Should filter correctly" }
    ],
    hints: [
      "Use [t for t in temps if t > 30]",
      "The condition goes after the if",
      "The variable before 'for' is what gets included"
    ]
  },
  { 
    id: 20, 
    name: "Woma Python (Aspidites ramsayi)", 
    imageUrl: "woma.jpg", 
    pythonConcept: "Input Function: input()", 
    info: "Burrowing python lured by specific vibration codes from researchers.", 
    key: "input() gets user input. It always returns a string.", 
    problem: "Get input into lure_code variable and print it back to confirm.", 
    solution: "lure_code = input('Enter code:')\nprint(lure_code)", 
    test_cases: [
      { input_simulation: "LURE123", expected_output: "LURE123" },
      { input_simulation: "SNAKE456", expected_output: "SNAKE456", description: "Should echo any input" }
    ],
    hints: [
      "input() returns what the user types",
      "Store the result in a variable",
      "Print the variable to display the input"
    ]
  },
  { 
    id: 21, 
    name: "Milk Snake (Lampropeltis triangulum)", 
    imageUrl: "milk.jpg", 
    pythonConcept: "Function Arguments (Default)", 
    info: "Harmless mimic; has default defensive behaviors when not threatened.", 
    key: "Default parameters provide values when arguments aren't specified.", 
    problem: "Define defense(mode='Passive') that prints 'Strike' if mode is 'Aggressive', otherwise prints the mode.", 
    solution: "def defense(mode='Passive'):\n    if mode == 'Aggressive':\n        print('Strike')\n    else:\n        print(mode)", 
    test_cases: [
      { function_call: "defense()", expected_output: "Passive" },
      { function_call: "defense('Aggressive')", expected_output: "Strike" },
      { function_call: "defense('Escape')", expected_output: "Escape", description: "Should handle different modes" }
    ],
    hints: [
      "Define parameter with = for default value",
      "Check if mode equals 'Aggressive'",
      "Use else for other cases"
    ]
  },
  { 
    id: 22, 
    name: "Emerald Tree Boa (Corallus caninus)", 
    imageUrl: "boa.jpg", 
    pythonConcept: "Recursive Functions", 
    info: "Coils in fractal patterns; recursive counting mimics its looping behavior.", 
    key: "Recursive functions call themselves with modified parameters until base case.", 
    problem: "Define trace(n) that prints n and calls itself with n-1 until n > 0. Call trace(3).", 
    solution: "def trace(n):\n    if n > 0:\n        print(n)\n        trace(n - 1)\ntrace(3)", 
    test_cases: [
      { expected_output: "3\n2\n1" },
      { function_call: "trace(2)", expected_output: "2\n1", description: "Should work with different starting values" }
    ],
    hints: [
      "Define the function with def trace(n):",
      "Check if n > 0 before recursing",
      "Call trace(n - 1) to continue"
    ]
  },
  { 
    id: 23, 
    name: "Anaconda (Eunectes murinus)", 
    imageUrl: "anaconda2.jpg", 
    pythonConcept: "Map Function", 
    info: "Massive constrictor; processes multiple prey size calculations simultaneously.", 
    key: "map() applies a function to all items. Use list() to convert the result.", 
    problem: "Given speeds = [10, 20, 30], divide each by 2 using map() and lambda, then print the new list.", 
    solution: "speeds = [10, 20, 30]\nnew_speeds = list(map(lambda x: x / 2, speeds))\nprint(new_speeds)", 
    test_cases: [
      { expected_output: "[5.0, 10.0, 15.0]" },
      { input: "speeds = [4, 6, 8]", expected_output: "[2.0, 3.0, 4.0]", description: "Should work with different lists" }
    ],
    hints: [
      "Use lambda x: x / 2 as the function",
      "Wrap map() with list() to see results",
      "map() takes function first, then list"
    ]
  },
  { 
    id: 24, 
    name: "Sidewinder (Crotalus cerastes)", 
    imageUrl: "sidewinder.jpg", 
    pythonConcept: "Set Data Structure", 
    info: "Desert traveler; eliminates duplicate tracking points to optimize movement.", 
    key: "Sets remove duplicates automatically. Convert with set() and back with list().", 
    problem: "tracks = [1, 2, 2, 3, 1] has duplicate positions. Convert to set to remove duplicates, then print sorted list.", 
    solution: "tracks = [1, 2, 2, 3, 1]\nunique_tracks = set(tracks)\nprint(sorted(list(unique_tracks)))", 
    test_cases: [
      { expected_output: "[1, 2, 3]" },
      { input: "tracks = [5, 5, 3, 3, 1]", expected_output: "[1, 3, 5]", description: "Should remove all duplicates" }
    ],
    hints: [
      "Convert list to set with set(tracks)",
      "Sets automatically remove duplicates",
      "Use sorted() to order the results"
    ]
  },
  { 
    id: 25, 
    name: "Black-Headed Python (Aspidites melanocephalus)", 
    imageUrl: "blackhead.jpg", 
    pythonConcept: "Classes and Objects (Basic)", 
    info: "Distinct species; modeled as objects with specific attributes.", 
    key: "Classes define objects. Create instances and access attributes with dot notation.", 
    problem: "Define class Snake with species = 'Python', create instance s, and print s.species.", 
    solution: "class Snake:\n    species = 'Python'\ns = Snake()\nprint(s.species)", 
    test_cases: [
      { expected_output: "Python" },
      { description: "Should create class and access attribute correctly" }
    ],
    hints: [
      "Use class ClassName: to define class",
      "Create instance with ClassName()",
      "Access attributes with instance.attribute"
    ]
  },
  { 
    id: 26, 
    name: "King Brown Snake (Pseudechis australis)", 
    imageUrl: "kingbrown.jpg", 
    pythonConcept: "Class Methods", 
    info: "High venom yield; methods calculate precise dosage requirements.", 
    key: "Methods are functions inside classes. They take self as first parameter.", 
    problem: "Add get_venom method to Snake class that returns 500, create instance s, and print s.get_venom().", 
    solution: "class Snake:\n    def get_venom(self):\n        return 500\ns = Snake()\nprint(s.get_venom())", 
    test_cases: [
      { expected_output: "500" },
      { description: "Should define method and call it correctly" }
    ],
    hints: [
      "Define method with def method_name(self):",
      "Methods must have self as first parameter",
      "Call with instance.method()"
    ]
  },
  { 
    id: 27, 
    name: "Yellow-bellied Sea Snake (Hydrophis platurus)", 
    imageUrl: "seasnake.jpg", 
    pythonConcept: "Inheritance", 
    info: "Sea-adapted snake; inherits traits from general sea creatures with specialized features.", 
    key: "Inheritance uses ClassName(ParentClass). Subclasses inherit all parent attributes/methods.", 
    problem: "Define SeaCreature base class and SeaSnake subclass, create SeaSnake instance s, print its class name.", 
    solution: "class SeaCreature:\n    pass\nclass SeaSnake(SeaCreature):\n    pass\ns = SeaSnake()\nprint(s.__class__.__name__)", 
    test_cases: [
      { expected_output: "SeaSnake" },
      { description: "Should create inheritance hierarchy correctly" }
    ],
    hints: [
      "Use class ChildClass(ParentClass): for inheritance",
      "__class__.__name__ gets the class name",
      "pass is used for empty classes"
    ]
  },
  { 
    id: 28, 
    name: "Tentacled Snake (Erpeton tentaculatum)", 
    imageUrl: "tentacled.jpg", 
    pythonConcept: "Generators (yield)", 
    info: "Unique sensory tentacles; yields detection data sequentially as it scans.", 
    key: "Generators use yield instead of return. They can be iterated with for loops.", 
    problem: "Define bait() generator that yields 'Bait 1' then 'Bait 2', then iterate and print both values.", 
    solution: "def bait():\n    yield 'Bait 1'\n    yield 'Bait 2'\nfor b in bait():\n    print(b)", 
    test_cases: [
      { expected_output: "Bait 1\nBait 2" },
      { description: "Should yield both values in sequence" }
    ],
    hints: [
      "Use yield instead of return",
      "Generator functions can have multiple yields",
      "Iterate with for loop to get all values"
    ]
  },
  { 
    id: 29, 
    name: "Python Regius (Ball Python)", 
    imageUrl: "ballpython.jpg", 
    pythonConcept: "Decorators (Basic)", 
    info: "Defensive curling behavior; decorators wrap functions with additional safety checks.", 
    key: "Decorators modify functions. Use @decorator_name above function definition.", 
    problem: "Define decorator @ball_up that prints 'Ball Up!' before attack() prints 'Strike!'. Call attack().", 
    solution: "def ball_up(func):\n    def wrapper():\n        print('Ball Up!')\n        return func()\n    return wrapper\n\n@ball_up\ndef attack():\n    print('Strike!')\n\nattack()", 
    test_cases: [
      { expected_output: "Ball Up!\nStrike!" },
      { description: "Should execute decorator before function" }
    ],
    hints: [
      "Decorator takes function as parameter",
      "Define wrapper function inside decorator",
      "Use @decorator above function definition"
    ]
  },
  { 
    id: 30, 
    name: "Inland Taipan (Omega Challenge)", 
    imageUrl: "omega_taipan.jpg", 
    pythonConcept: "Advanced Lambda Functions", 
    info: "Most venomous land snake; final synthesis challenge combining multiple concepts.", 
    key: "Lambda creates anonymous functions: lambda parameters: expression.", 
    problem: "Use lambda to create function calc that computes x*2 + y for x=10, y=5 and print result.", 
    solution: "calc = lambda x, y: x * 2 + y\nprint(calc(10, 5))", 
    test_cases: [
      { expected_output: "25" },
      { function_call: "calc(5, 3)", expected_output: "13", description: "Should work with different inputs" }
    ],
    hints: [
      "Lambda syntax: lambda x, y: expression",
      "Assign lambda to variable to use as function",
      "Call like normal function: variable(arg1, arg2)"
    ]
  }
];

// Additional utility for challenge management
const challengeUtils = {
  getChallengeById: (id) => allChallenges.find(challenge => challenge.id === id),
  
  getNextChallenge: (currentId) => {
    const next = allChallenges.find(challenge => challenge.id === currentId + 1);
    return next || null;
  },
  
  getPreviousChallenge: (currentId) => {
    const prev = allChallenges.find(challenge => challenge.id === currentId - 1);
    return prev || null;
  },
  
  getChallengeProgress: () => {
    const completed = getCompletedChallenges();
    return {
      completed: completed.length,
      total: allChallenges.length,
      percentage: Math.round((completed.length / allChallenges.length) * 100)
    };
  },
  
  validateSolution: (challengeId, userCode) => {
    const challenge = challengeUtils.getChallengeById(challengeId);
    if (!challenge) return { valid: false, error: "Challenge not found" };
    
    // This would be implemented based on your testing system
    return { valid: true, message: "Solution validated!" };
  }
};

  /* ------------------ Rendering Helpers ------------------ */
const renderNavbar = () => {
    // Check login status
    const isLoggedIn = localStorage.getItem("venomrush_logged_in") === "true";
    const storedUser = JSON.parse(localStorage.getItem("venomrush_user"));

    let authSection = '';
    let loginLink = '';

    if (isLoggedIn && storedUser) {
        // If logged in: Show welcome message and logout button
        authSection = `
        <div class="flex items-center space-x-4 text-green-400 font-semibold">
            <span>Welcome, ${escapeHtml(storedUser.username)}!</span>
            <button onclick="logout()" class="text-gray-400 hover:text-red-400 text-sm border border-gray-600 px-3 py-1 rounded-md transition">
                Logout
            </button>
        </div>
        `;
    } else {
        // If logged out: Show "Login / Sign Up" link
        loginLink = `<a href="auth.html" class="text-gray-400 hover:text-green-400 transition">Login / Sign Up</a>`;
    }

    return `
      <nav class="flex justify-between items-center px-8 py-4 bg-black border-b border-gray-800">
        <div class="flex items-center space-x-8">
          <a href="#" onclick="navigate('home')" class="text-green-500 font-bold text-lg hover:text-green-400 transition">Home</a>
          <a href="#" onclick="navigate('levels')" class="text-gray-400 hover:text-green-400 transition">Meet the Snakes</a>
          ${loginLink}
        </div>
        ${authSection}
      </nav>
    `;
  };

  const renderHome = () => {
    const completedCount = getCompletedChallenges().length;
    const total = allChallenges.length;
    const content = `
      ${renderNavbar()}
      <main class="container" style="padding-top:10px">
        <div class="grid cols-2" style="gap:18px;align-items:center">
          <div class="card">
            <h2 style="font-size:38px;color:#fff;margin-bottom:8px">Welcome to <span style="color:var(--accent)">${APP_NAME}</span></h2>
            <p class="muted" style="margin-bottom:14px">Master Python basics by solving 30 progressive challenges inspired by snakes. Type your code, run it, and progress through levels.</p>
            <div style="display:flex;gap:12px;align-items:center">
              <button class="btn" onclick="navigate('levels')">Start the Game</button>
              <button class="btn" onclick="navigate('levels')" style="background:transparent;border:1px solid var(--panel-border);color:var(--muted)">Meet Levels</button>
            </div>
            <div style="margin-top:18px" class="muted">Progress: <strong style="color:var(--accent)">${completedCount}</strong> / ${total} levels complete</div>
          </div>
          <div class="card" style="display:flex;align-items:center;justify-content:center;height:320px">
            <img class="img-hero" src="${HOME_PAGE_IMAGE_URL}" alt="Hero" onerror="this.onerror=null; this.src='https://placehold.co/600x400/000/34D399?text=Venom+Rush+Placeholder'">
          </div>
        </div>
      </main>
      <footer><div class="container muted">Made with 🐍 — Type carefully, neutralize precisely.</div></footer>
    `;
    APP_ROOT.innerHTML = content;
  };

const renderLevels = () => {
  const completed = getCompletedChallenges();
  const tiles = allChallenges.map(c => {
    const done = completed.includes(c.id);
    return `
      <div class="level-tile card" onclick="navigate('challenge', ${c.id})">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px">
          <div style="flex:1">
            <div class="level-title">Level ${c.id}</div>
            <div class="muted" style="font-size:1.1rem;margin-bottom:8px">${c.pythonConcept}</div>
          </div>
          <div>${done ? '<span class="status ok">✅ DONE</span>' : '<span class="status lock">🔒 LOCKED</span>'}</div>
        </div>
        <div class="snake-name">${c.name}</div>
      </div>
    `;
  }).join('');

  // Render the page content
  const content = `
    ${renderNavbar()}
    <main class="container" style="padding-top:20px">
      <div style="text-align:center;margin-bottom:30px">
        <h2 style="font-size:2.8rem;color:var(--accent);margin:0;text-shadow:0 0 20px rgba(52,211,153,0.3)">
          Meet the Snakes
        </h2>
        <div class="muted" style="font-size:1.2rem;margin-top:8px">
          ${allChallenges.length} Python Challenges Await
        </div>
      </div>
      <section class="levels-grid">${tiles}</section>
    </main>
    <footer>
      <div class="container muted" style="font-size:1.1rem">
        Progress: 
        <strong style="color:var(--accent)">${completed.length}</strong> / ${allChallenges.length} levels completed
      </div>
    </footer>
  `;

  APP_ROOT.innerHTML = content;
};

// Helper function
function truncate(s, n) {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

// Render a single challenge view
const renderChallenge = (id) => {
  const challenge = allChallenges.find(x => x.id === id);
  if (!challenge) {
    navigate('levels');
    return;
  }

  currentChallengeId = id;
  const completed = getCompletedChallenges();
  const isCompleted = completed.includes(id);
  const savedCode = loadChallengeCode(id);

  const content = `
    ${renderNavbar()}
    <main class="container" style="padding-top:6px">
      <div style="display:grid;grid-template-columns:1fr 480px;gap:18px">
        <div>
          <div class="card" style="margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div>
                <h3 style="font-size:22px">${escapeHtml(challenge.name)} <span style="color:var(--accent);font-weight:700"> (Level ${challenge.id})</span></h3>
                <div class="muted" style="margin-top:6px">${escapeHtml(challenge.pythonConcept)}</div>
              </div>
              <div>
                ${isCompleted ? '<span class="status ok">Completed</span>' : '<span class="status lock">Unsolved</span>'}
              </div>
            </div>
            <hr style="border:none;border-top:1px solid rgba(255,255,255,0.03);margin:12px 0">
            <div style="display:flex;gap:14px;align-items:flex-start">
              <img src="${challenge.imageUrl}" onerror="this.onerror=null;this.src='https://placehold.co/360x200/000/34D399?text=No+Image'" class="img-hero" style="width:360px;height:400px;object-fit:cover" alt="${escapeHtml(challenge.name)}">
              <div style="flex:1">
                <h4 style="margin-bottom:6px">I. The Lore</h4>
                <p class="muted" style="margin-top:10px;margin-bottom:20px">${escapeHtml(challenge.info)}</p>
                <h4 style="margin-bottom:10px;color:#fca5a5">II. The Key to Kill</h4>
                <pre style="background:#071018;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.02);font-family:ui-monospace">${escapeHtml(challenge.key)}</pre>
              </div>
            </div>
          </div>

          <div class="card" style="margin-bottom:12px">
            <h4>Python Challenge</h4>
            <p class="muted" style="white-space:pre-wrap">${escapeHtml(challenge.problem)}</p>
          </div>

          <div class="card">
            <h4>Your Solution</h4>
            <textarea id="code-editor" class="code-editor" spellcheck="false" placeholder="# Write your Python code here...">${escapeHtml(savedCode)}</textarea>
            <div style="display:flex;gap:10px;margin-top:10px;align-items:center">
              <button class="btn" id="run-btn">Execute & Check</button>
              <button class="btn" id="save-btn" style="background:#0ea5a1;color:#002021">Save</button>
              <button class="btn" id="reset-btn" style="background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--muted)">Reset</button>
              <div style="margin-left:auto" class="muted">Auto-saves per level</div>
            </div>

            <div style="margin-top:12px">
              <h4>Console Output</h4>
              <pre id="output-console" class="console"></pre>
              <div id="next-level-container" style="margin-top:12px"></div>
            </div>
          </div>

          <div style="margin-top:12px;display:flex;justify-content:center">
            <button class="btn" onclick="navigate('levels')">← Back to Levels</button>
          </div>
        </div>

        <aside>
          <div class="card">
            <h4>Hints & Testing Notes</h4>
            <ul class="muted" style="margin-top:8px">
              <li>Code is simulated — match the core logic or expected output to pass tests.</li>
              <li>For functions & decorators, include the function definition and a call (or the provided function_call string).</li>
              <li>For input()-based challenges, simulation uses a test input described by the challenge.</li>
            </ul>
          </div>

          <div class="card" style="margin-top:12px">
            <h4>Level Info</h4>
            <p class="muted">Concept: <strong style="color:var(--accent)">${escapeHtml(challenge.pythonConcept)}</strong></p>
            <p class="muted">Level ID: ${challenge.id}</p>
            <p class="muted">Saved code found: <strong style="color:var(--accent)">${savedCode ? 'Yes' : 'No'}</strong></p>
          </div>
        </aside>
      </div>
    </main>
  `;
  APP_ROOT.innerHTML = content;

  // Wire up buttons
  document.getElementById('run-btn').addEventListener('click', checkChallenge);
  document.getElementById('save-btn').addEventListener('click', () => {
    const code = document.getElementById('code-editor').value;
    saveChallengeCode(id, code);
    toast('Saved.');
  });
  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Reset code for this level?')) {
      document.getElementById('code-editor').value = '';
      saveChallengeCode(id, '');
    }
  });
};


  /* ------------------ Simulation / Checking Logic ------------------ */
  // Heuristic engine: tries to determine whether user's code satisfies expected outputs/structure.
  function simulateAndCheck(userCode, challenge) {
    const userNorm = normalize(userCode);
    const results = [];
    const testCases = challenge.test_cases || [];

    // For each test case, determine expected and success
    for (const t of testCases) {
      const expected = normalize(t.expected_output || '');
      let passed = false;
      let simulatedOutput = '';

      // If challenge provides a 'solution' string, check for presence
      if (challenge.solution) {
        const solNorm = normalize(challenge.solution);
        if (solNorm && userNorm.includes(solNorm)) {
          // assume matches expected output(s)
          passed = true;
          simulatedOutput = expected || normalizeOutputFromSolution(challenge.solution);
        }
      }

      // If test case uses function_call, check presence of call OR function and call
      if (!passed && t.function_call) {
        const funcCallNorm = normalize(t.function_call);
        if (userNorm.includes(funcCallNorm)) {
          passed = true;
          simulatedOutput = expected;
        } else {
          // check if the code defines a function with that name and maybe returns the expected
          const fnName = (t.function_call.match(/([a-zA-Z_]\w*)\s*\(/) || [])[1];
          if (fnName && userNorm.includes(`def ${fnName}`) && userNorm.includes(fnName)) {
            passed = true;
            simulatedOutput = expected;
          }
        }
      }

      // For input_simulation test cases
      if (!passed && t.input_simulation) {
        // if user code contains input( we accept if it prints the simulated input or uses it as output
        if (userNorm.includes('input(')) {
          // If user prints the input variable or the literal input simulation, accept
          if (userNorm.includes(normalize(t.input_simulation)) || userNorm.includes("print(")) {
            passed = true;
            simulatedOutput = expected || t.input_simulation;
          }
        } else {
          // code might directly use the expected output
          if (userNorm.includes(expected)) {
            passed = true;
            simulatedOutput = expected;
          }
        }
      }

      // Fallback: if expected appears in user code (e.g., print('Hiss') contains Hiss)
      if (!passed && expected) {
        if (userNorm.includes(expected)) {
          passed = true;
          simulatedOutput = expected;
        }
      }

      // Another fallback: for multi-line expected outputs, if all expected lines present
      if (!passed && expected && expected.includes('\n')) {
        const parts = expected.split(/\n+/).map(p => normalize(p));
        const allPresent = parts.every(p => p && userNorm.includes(p));
        if (allPresent) {
          passed = true;
          simulatedOutput = expected;
        }
      }

      // If still not passed, set simulatedOutput to blank or a short hint
      if (!passed) {
        simulatedOutput = ''; // empty because failed
      }
      results.push({ passed, expected, simulatedOutput });
    }

    // overall pass only if all tests passed
    const allPassed = results.length > 0 && results.every(r => r.passed);
    return { allPassed, results };
  }

  // Try to derive a predicted output from the solution string when no explicit expected provided
  function normalizeOutputFromSolution(sol) {
    // cheap heuristic: look for print('...') or print("...")
    const m = sol.match(/print\((?:'([^']*)'|"([^"]*)")\)/);
    if (m) return normalize(m[1] || m[2] || '');
    return '';
  }

  /* ------------------ Check & UI Update ------------------ */
  function checkChallenge() {
    const editor = document.getElementById('code-editor');
    const outputConsole = document.getElementById('output-console');
    const nextLevelContainer = document.getElementById('next-level-container');
    if (!editor || !outputConsole) return;

    const userCode = editor.value || '';
    saveChallengeCode(currentChallengeId, userCode);

    const challenge = allChallenges.find(c => c.id === currentChallengeId);
    if (!challenge) {
      outputConsole.textContent = 'Error: Challenge not found.';
      return;
    }

    outputConsole.textContent = '>>> Running simulation...\n\n';
    const start = Date.now();
    // simulate evaluation
    const { allPassed, results } = simulateAndCheck(userCode, challenge);

    // build console message
    if (allPassed) {
      const outputs = results.map(r => r.simulatedOutput || r.expected).filter(Boolean).join('\n');
      outputConsole.textContent = `>>> Execution Successful\n\n${outputs}\n\n[NEUTRALIZED] Success! The code neutralized the ${challenge.name}.`;
      markCompleted(currentChallengeId);
      // show next button
      const nextId = currentChallengeId + 1;
      let html = '';
      if (nextId <= allChallenges.length) {
        html = `<button class="btn" onclick="navigate('challenge', ${nextId})">Move to Next Level →</button>`;
      } else {
        html = `<button class="btn" onclick="navigate('levels')">All Challenges Complete! (Back to Map)</button>`;
      }
      nextLevelContainer.innerHTML = html;
    } else {
      // show failed with hints
      outputConsole.textContent = `>>> Execution Failed\n\n[STATUS] The snake has poisoned you! Try again.\n\nHints:\n- Check the required output or function signature shown in The Key to Kill.\n- Ensure you included a print statement for the expected output.\n- For function challenges, define the function AND call it (or include the function_call string).`;
      nextLevelContainer.innerHTML = '';
      // minor heuristic: if any test had partial matches, show expected
      const partials = results.filter(r => !r.passed && r.expected).map(r => r.expected);
      if (partials.length) {
        outputConsole.textContent += `\n\nExpected (one of):\n${partials.join('\n')}`;
      }
    }

    // save result time
    const took = Date.now() - start;
    // small UX: flash saved
    toast(allPassed ? 'Level complete!' : 'Checked (not passed)');
  }

  function markCompleted(id) {
    const arr = getCompletedChallenges();
    if (!arr.includes(id)) {
      arr.push(id);
      saveCompletedChallenges(arr);
    }
  }

  /* ------------------ Tiny Toast ------------------ */
  let toastTimer = null;
  function toast(msg) {
    if (!document.getElementById('vr-toast')) {
      const t = document.createElement('div');
      t.id = 'vr-toast';
      t.style.position = 'fixed';
      t.style.right = '18px';
      t.style.bottom = '18px';
      t.style.padding = '10px 14px';
      t.style.borderRadius = '10px';
      t.style.background = 'rgba(2,6,7,0.85)';
      t.style.color = '#e6f4f1';
      t.style.boxShadow = '0 6px 20px rgba(0,0,0,0.6)';
      t.style.zIndex = 99999;
      document.body.appendChild(t);
    }
    const tEl = document.getElementById('vr-toast');
    tEl.textContent = msg;
    tEl.style.opacity = '1';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>{ tEl.style.opacity='0'; }, 2200);
  }

  /* ------------------ Navigation Controller ------------------ */
  window.navigate = (view, challengeId = null) => {
    currentView = view;
    currentChallengeId = challengeId;
    // render
    switch (view) {
      case 'home': renderHome(); break;
      case 'levels': renderLevels(); break;
      case 'challenge':
        if (challengeId !== null) renderChallenge(challengeId);
        else renderLevels();
        break;
      default: renderHome();
    }
    // expose checkChallenge globally (for buttons referencing it)
    window.checkChallenge = checkChallenge;
  };

  /* ------------------ Init ------------------ */
  window.addEventListener('load', () => {
    // attach navigation to window already done
    // start at home (or if user has progress, show levels)
    navigate('home');
  });

  // In case script executed after load
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    navigate('home');
  }
  // ===== Random Color Typing Effect =====
document.addEventListener("input", (event) => {
  if (event.target.id === "code-editor") {
    const colors = ["#FF79C6", "#8BE9FD", "#50FA7B", "#F1FA8C", "#BD93F9"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    event.target.style.color = randomColor;
  }
});


})();

