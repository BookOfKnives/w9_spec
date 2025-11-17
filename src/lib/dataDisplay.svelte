<script>
import { randomPersonProduct, randomUsers } from '../database/FakerDB.svelte.js' 
  let string = "DataDisplay online."
   console.log(string)

   
</script>

<h2>HTML Table</h2>
<p>{randomPersonProduct.fullName}</p>
<p>{randomPersonProduct.product}</p>
<p>{randomUsers}</p>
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