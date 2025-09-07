Cypress.Commands.add('postUser', (payload) => {
    cy.request({
        method: 'POST',
        url: '/Account/v1/User',
        failOnStatusCode: false,
        body: payload,
        headers: {
            'Content-Type': 'application/json'
        }
    })
})

Cypress.Commands.add('postUserToken', (payload) => {
    cy.request({
        method: 'POST',
        url: '/Account/v1/GenerateToken',
        failOnStatusCode: false,
        body: payload,
        headers: {
            'Content-Type': 'application/json'
        }
    })
})

Cypress.Commands.add('postUserAuthorized', (payload) => {
    cy.request({
        method: 'POST',
        url: '/Account/v1/Authorized',
        failOnStatusCode: false,
        body: payload,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}) 

Cypress.Commands.add('postUserLogin', (payload) => {
    cy.request({
        method: 'POST',
        url: '/Account/v1/Login',
        failOnStatusCode: false,
        body: payload,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}) 

Cypress.Commands.add('postUserBooking', (payload, token) => {
    cy.request({
        method: 'POST',
        url: '/BookStore/v1/Books',
        failOnStatusCode: false,
        body: payload,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
}) 

Cypress.Commands.add('getBooking', () => {
    cy.request({
        method: 'Get',
        url: '/BookStore/v1/Books',
        failOnStatusCode: false,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}) 

Cypress.Commands.add('getUser', (id, auth) => {
    cy.request({
        method: 'GET',
        url: `/Account/v1/User/${id}`,
        failOnStatusCode: false,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${auth}`
        }
    })
})