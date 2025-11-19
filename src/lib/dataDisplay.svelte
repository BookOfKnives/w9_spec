<script>
// import { randomPersonProduct, randomUsers } from '../database/FakerDB.svelte.js' 
import DbTreatment from "./DbTreatment.svelte";

let string = "DataDisplay online."
   console.log(string)

   
</script>
<!-- data goes into array -->
<h2>HTML Table</h2>
<DbTreatment />
<!-- <p>{randomPersonProduct.fullName}</p> -->
<!-- <p>{randomPersonProduct.product}</p>
<p>{randomUsers[1]['username']}</p> -->
<table>
    <thead></thead>
    <tbody>
        <tr>

            
            <td>1</td>
        </tr>
        <tr>
            
            <td>2</td>
        </tr>
        <tr>

            <td>3</td>
        </tr>
    </tbody>
</table>