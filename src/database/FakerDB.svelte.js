    import { faker } from '@faker-js/faker';
    
    console.log("FakerDB online")

    export const randomPersonProduct = $state({
        fullName:faker.person.fullName(),
        product:faker.commerce.product()
    })


console.log(randomPersonProduct)


