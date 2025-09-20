/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
router.on('/').renderInertia('login')
router.on('/dashboard').renderInertia('dashboard')
router.on('/login').renderInertia('login')
router.on('/signup').renderInertia('signup')
