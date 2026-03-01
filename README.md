# Memory Card Game

## This is an Odin Project with React 
#### Started on 24 FEB 2026
#### Finished on 1 MAR 2026

I Learned a lot from this project, such as:

* How to insert into an array without mutating the entire array
* Shuffling Arrays
* It also gave me a chance to polish on my API calls, such as fetching data, I basically went back to basics.
* Passing data to parents was kinda hard, so I tried coming up with two approaches to this:

    ```
    // How will the card know if it has been clicked thus far?
        // You need to pass down the ID, 
        // You need to store all the clicked cards in array
        // Each time a card is click, map down the array and find out if it is there

    // Another approach
        // Pass an "isChosen" flag on each card with a bolean value, initialize with false
        // if the card has been clicked, isChosen is set to true,
        // so if (isChosen) then Game Over

    // Problem:
    // How will the parent container "App" know that the card has been clicked? How do you pass the data upwards?
    ```
* I also got a big brain moment when I tried adding some Pokemons, and I couldn't remember their names, but then I noticed that the API call, could accept an ID, so I typed in a random number and voila -- a Pokemon was called, then it hit me, what if I could just generate an array of random numbers, I did and it works on every initial render. 
* I also realize that instead of updating the Virtual UI, for randomizing the card on every click, I could simply re-order the array.


### Future features to add:

When I get back on this project, I would be adding a couple things:

* Since we have the control to generate the number of cards we want, I would like to add a `Difficulty` option, where users are prompted to generate more cards, since there are a total of `1025` Pokemons as of this writing, we could go towards it, but I doubt anyone would remember that many. An example could be `Hard: 100`.




* A Win Function `if score === pokedex.length`, meaning the user has found all the Pokemons.

* I was not yet satisfied with the UI, and I will get back on that, for now this is meets the project requirements.

### References:

* [Inserting into an Array](https://react.dev/learn/updating-arrays-in-state#inserting-into-an-array)
* [Shuffling an Array](https://react.dev/learn/updating-arrays-in-state#making-other-changes-to-an-array)
* [Fisher-Yates Shuffle](https://dev.to/tanvir_azad/fisher-yates-shuffle-the-right-way-to-randomize-an-array-4d2p)