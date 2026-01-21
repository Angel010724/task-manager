// src/lib/email.js

// ✅ CONFIGURACIÓN: EmailJS para servidor (REST API)
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID  
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

// ✅ FUNCIÓN: Enviar email con EmailJS REST API (para servidor)
const sendEmailWithEmailJS = async (templateParams) => {
    try {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                service_id: EMAILJS_SERVICE_ID,
                template_id: EMAILJS_TEMPLATE_ID,
                user_id: EMAILJS_PUBLIC_KEY,
                template_params: templateParams
            })
        })

        if (!response.ok) {
            const errorText = await response.text()
            throw new Error(`EmailJS REST API failed: ${response.status} - ${errorText}`)
        }

        const result = await response.json()
        return result
    } catch (error) {
        throw new Error(`EmailJS error: ${error.message}`)
    }
}

// ✅ FUNCIÓN PRINCIPAL: Solo EmailJS
export const sendTaskReminder = async (userEmail, task) => {
    const templateParams = {
        to_email: userEmail,
        user_email: userEmail,
        task_title: task.title,
        task_description: task.description || 'Sin descripción',
        task_due_date: new Date(task.dueDate).toLocaleString('es-ES'),
        task_status: task.status === 'PENDING' ? 'Pendiente' : 
                    task.status === 'IN_PROGRESS' ? 'En Progreso' : 'Completada',
        from_name: 'TaskManager'
    }

    try {
        console.log('📧 Enviando email a:', userEmail)
        
        // ✅ MÉTODO ÚNICO: EmailJS REST API
        const result = await sendEmailWithEmailJS(templateParams)
        
        console.log('✅ Email enviado exitosamente con EmailJS!')
        console.log('📧 Result:', result)
        
        return { success: true, messageId: result.message || 'OK', method: 'EmailJS' }
        
    } catch (error) {
        console.error('❌ Error enviando email:', error.message)
        
        return { 
            success: false, 
            error: error.message
        }
    }
}

// ✅ FUNCIÓN: Para enviar desde el cliente (componente React)
export const sendTaskReminderClient = async (userEmail, task) => {
    // Esta función debe importar @emailjs/browser dinámicamente solo en el cliente
    if (typeof window === 'undefined') {
        throw new Error('sendTaskReminderClient solo puede ejecutarse en el cliente')
    }

    const { default: emailjs } = await import('@emailjs/browser')
    
    const templateParams = {
        to_email: userEmail,
        user_email: userEmail,
        task_title: task.title,
        task_description: task.description || 'Sin descripción',
        task_due_date: new Date(task.dueDate).toLocaleString('es-ES'),
        task_status: task.status === 'PENDING' ? 'Pendiente' : 
                    task.status === 'IN_PROGRESS' ? 'En Progreso' : 'Completada',
        from_name: 'TaskManager'
    }
    
    try {
        const result = await emailjs.send(
            process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
            process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
            templateParams,
            process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        )
        
        return { success: true, messageId: result.text, method: 'EmailJS-Client' }
    } catch (error) {
        return { success: false, error: error.text || error.message, method: 'EmailJS-Client' }
    }
}