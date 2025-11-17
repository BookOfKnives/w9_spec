    import { faker } from '@faker-js/faker';
    
    console.log("FakerDB online")

    export const randomPersonProduct = $state({
        fullName:faker.person.fullName(),
        product:faker.commerce.product()
    })

    function createRandomUser() {
        return {
            userId: faker.string.uuid(),
            username: faker.internet.username(),
            email: faker.internet.email(),
            favoriteProduct: faker.commerce.product(),
            birthdate: faker.date.birthdate(),
        }
    }

    export const randomUsers = faker.helpers.multiple(createRandomUser, {count: 5,})


console.log(randomPersonProduct)
console.log(randomUsers)


