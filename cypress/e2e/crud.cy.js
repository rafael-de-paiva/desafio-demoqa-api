/// <reference types="cypress" />

describe('Crud test process', () => {
    const bodyUser = {
        "userName": `admin${Math.floor(Math.random() * 100)}`,
        "password": "P@ssword123"
    }

    let id = ""
    let auth = ""

    it('should create a user', () => {
        cy.postUser(bodyUser).then((response) => {
            expect(response.status).to.equal(201)
            expect(response.body.username).to.equal(bodyUser.userName)
        })
    })

    it('should generate a token', () => {
        cy.postUserToken(bodyUser).then((response) => {
            expect(response.status).to.equal(200)
            expect(response.body.status).to.equal('Success')
        })
    })

    it('should check if is authenticated', () => {
        cy.postUserAuthorized(bodyUser).then((response) => {
            expect(response.status).to.equal(200)
            expect(response.body).to.equal(true)
        })
    })

    it('should get book list', () => {
        cy.getBooking().then((response) => {
            expect(response.status).to.equal(200)
        })
    })

    it('should reserve a book', () => {
        cy.postUserLogin(bodyUser).then((response) => {
            id = response.body.userId
            auth = response.body.token

            const bookingPayload = {
                "userId": id,
                "collectionOfIsbns": [{ "isbn": "9781449337711" }]
            }

            cy.postUserBooking(bookingPayload, auth).then((response) => {
                expect(response.status).to.equal(201)
            })
        })
    })

    it('should get user info', () => {
        cy.postUserLogin(bodyUser).then((response) => {
            id = response.body.userId
            auth = response.body.token
            cy.getUser(id, auth).then((response) => {
                expect(response.status).to.equal(200)
            })
        })
    })
})