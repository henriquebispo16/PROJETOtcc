import React from 'react'

const Login = () => {
    return(
        <div className='container'>
            <form action>
                <h1>Faça o login</h1>

                <div>
                <input type="email" placeholder="E-mail" />
               
                </div>

                <div>
                    <input type="password" placeholder="Senha" />   
                </div>
                <button>Entrar</button>
            </form>
        </div>
    )
}

export default Login