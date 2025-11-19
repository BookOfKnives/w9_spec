<!-- //1911 2025
//12:23
//behandling af db -- sortering, søgning? -->
<!-- arrayet med navne er et state object for svelte. -->
<script>

    import { randomUsers } from '../database/FakerDB.svelte.js'

 console.log("test -- dbtreamtnt.svelte")
 console.log(randomUsers)
// console.log(randomUsers[1])
// console.log(randomUsers[1]['username'])

let sortedUsers = randomUsers.sort(function (a, b) {
    if (a.username < b.username) {
        return -1;
    }
    if (a.username > b.username) {
        return 1;
    }
    return 0;
});
console.log("sorted?")
console.log(sortedUsers)
 
</script>

