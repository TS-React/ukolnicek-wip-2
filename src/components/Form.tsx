import './Form.css'
import { useState } from 'react'

export type FormData = {
  title: string;
  description: string;
}

export function Form() {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Odeslání formuláře', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Nový úkol</h2>

      <div className="form__field">
        <label htmlFor="title" className="form__label">Úkol</label>
        <input
          type="text"
          id="title"
          name="title"
          className="form__input"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div className="form__field">
        <label htmlFor="title" className="form__label">Popis úkolu</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="form__input"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="form__button">📋 Přidat úkol</button>
    </form>
  )
}

