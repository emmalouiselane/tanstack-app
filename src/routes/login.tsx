import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google'
import { useAuth } from '../contexts/AuthContext'
import { GOOGLE_CLIENT_ID } from '../config/googleOAuth'
import { jwtDecode } from 'jwt-decode'

export const Route = createFileRoute('/login')({
  component: Login,
})

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleGoogleSuccess = (credentialResponse: any) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential) as any
      const user = {
        id: decoded.sub,
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
      }
      login(user)
      navigate({ to: '/' })
    } catch (error) {
      console.error('Error decoding token:', error)
    }
  }

  const handleGoogleError = () => {
    console.error('Google Login Failed')
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="flex items-center justify-center py-4 px-4">
        <div className="max-w-md w-full space-y-8 mt-16">
          <div>
            <h2 className="text-center text-3xl font-extrabold text-gray-900">
              Sign in to your account
            </h2>
          </div>
          <div className="mt-8 space-y-6">
            <div className="rounded-md -space-y-px">
              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                  useOneTap
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">
                By signing in, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  )
}
