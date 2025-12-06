// app/models/employee.ts
import mongoose from 'mongoose'
import hash from '@adonisjs/core/services/hash'

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
}, {
  timestamps: true
})

// Hash password sebelum save
employeeSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await hash.make(this.password)
  }
  next()
})

// Method untuk compare password
employeeSchema.methods.verifyPassword = function (password: string) {
  return hash.verify(this.password, password)
}

export const EmployeeModel = mongoose.model('Employee', employeeSchema, 'employees')