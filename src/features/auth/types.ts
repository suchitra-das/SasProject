export type AuthCredentials = {
  email: string
  password: string
}

export type AuthFormProps = {
  onSubmit: (credentials: AuthCredentials) => void
}
