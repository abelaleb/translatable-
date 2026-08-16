import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Award, Briefcase, Globe, Languages, Upload, FileText, X, ArrowRight } from 'lucide-react'
import { z } from 'zod'
import heroImage from "@/assets/hero-careers.jpg"

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/components/ui/use-toast'
import { MainLayout } from '@/components/layouts/main-layout'
import { Badge } from '@/components/ui/badge'
import { api } from '@/lib/api'

const applicantSchema = z.object({
  first_name: z.string().min(1, 'First name is required').max(100),
  last_name: z.string().min(1, 'Last name is required').max(100),
  gender: z.enum(['MALE', 'FEMALE']),
  phone_number: z.string().optional(),
  email: z.string().email('Invalid email address'),
  house_number: z.string().optional(),
  town: z.string().optional(),
  postcode: z.string().optional(),
  skills: z.array(z.string()).min(1, 'Select at least one skill'),
  language: z.array(z.string()).min(1, 'Enter at least one language'),
  dspi_certificate: z.boolean().default(false),
})

type ApplicantFormData = z.infer<typeof applicantSchema>

const SKILLS_OPTIONS = [
  "Document Translation",
  "Audio Translation",
  "Video Subtitling",
  "Literary Translation",
  "Legal and Certification Translation",
  "Others"
]

const benefits = [
  {
    icon: Globe,
    title: "Remote Opportunities",
    description: "Work from anywhere in the world with flexible hours"
  },
  {
    icon: Languages,
    title: "Multiple Languages",
    description: "Opportunities in 100+ language pairs"
  },
  {
    icon: Award,
    title: "Professional Growth",
    description: "Continuous learning and certification support"
  }
]

export default function Careers() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const { toast } = useToast()

  const form = useForm<ApplicantFormData>({
    resolver: zodResolver(applicantSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      gender: undefined,
      phone_number: '',
      email: '',
      house_number: '',
      town: '',
      postcode: '',
      skills: [],
      language: [],
      dspi_certificate: false,
    },
  })

  const onSubmit = async (data: ApplicantFormData) => {
    console.log("Form data:", data)
    
    if (!resumeFile) {
      toast({
        title: 'Error',
        description: 'Please upload your resume',
        variant: 'destructive',
      })
      return
    }

    setIsSubmitting(true)

    try {
      const formData = new FormData()
      
      formData.append('first_name', data.first_name)
      formData.append('last_name', data.last_name)
      formData.append('gender', data.gender)
      formData.append('email', data.email)
      
      if (data.phone_number) {
        formData.append('phone_number', data.phone_number)
      }
      if (data.house_number) {
        formData.append('house_number', data.house_number)
      }
      if (data.town) {
        formData.append('town', data.town)
      }
      if (data.postcode) {
        formData.append('postcode', data.postcode)
      }
      
      data.skills.forEach((skill) => {
        formData.append('skills', skill)
      })
      data.language.forEach((lang) => {
        formData.append('language', lang)
      })
      
      formData.append('has_dspi_certificate', data.dspi_certificate ? 'True' : 'False')
      
      formData.append('resume', resumeFile)
      
      // Log FormData contents (FormData can't be logged directly)
      console.log('FormData contents:')
      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          console.log(`${key}:`, {
            name: value.name,
            type: value.type,
            size: value.size,
          })
        } else {
          console.log(`${key}:`, value)
        }
      }
      
      const response = await api.applicants.create(formData)
      console.log('Response:', response)
      
      form.reset()
      setResumeFile(null)
      toast({
        title: 'Application Submitted',
        description: response.data?.message || 'Your application has been submitted successfully! We will contact you soon.',
      })
    } catch (error: unknown) {
      console.error('Error submitting application:', error)
      
      // Log full error response for debugging
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { 
          response?: { 
            status?: number
            statusText?: string
            data?: { message?: string; error?: string; detail?: string } | Record<string, unknown> | string
          } 
        }
        
        console.error('Error Status:', axiosError.response?.status)
        console.error('Error Status Text:', axiosError.response?.statusText)
        console.error('Error Response Data:', axiosError.response?.data)
      }
      
      let errorMessage = 'Failed to submit application. Please try again.'
      
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { 
          response?: { 
            status?: number
            data?: { message?: string; error?: string; detail?: string } | Record<string, unknown> | string
          } 
        }
        
        // Handle 401 Unauthorized specifically
        if (axiosError.response?.status === 401) {
          errorMessage = 'Authentication required. Please ensure the application endpoint allows public submissions.'
        } else if (axiosError.response?.status === 400) {
          // Handle 400 Bad Request (validation errors)
          const responseData = axiosError.response.data
          
          if (typeof responseData === 'string') {
            errorMessage = responseData
          } else if (responseData && typeof responseData === 'object') {
            // Check for common error fields
            if ('message' in responseData) {
              errorMessage = String(responseData.message)
            } else if ('error' in responseData) {
              errorMessage = String(responseData.error)
            } else if ('detail' in responseData) {
              errorMessage = String(responseData.detail)
            } else {
              // Handle validation errors (object with field names as keys)
              // Format: { field_name: ["error message"], ... }
              const errorObj = responseData as Record<string, unknown>
              const errorMessages: string[] = []
              
              Object.entries(errorObj).forEach(([field, errors]) => {
                if (Array.isArray(errors)) {
                  errors.forEach((err) => {
                    if (typeof err === 'string') {
                      errorMessages.push(`${field}: ${err}`)
                    }
                  })
                } else if (typeof errors === 'string') {
                  errorMessages.push(`${field}: ${errors}`)
                }
              })
              
              if (errorMessages.length > 0) {
                errorMessage = errorMessages.join(', ')
              } else {
                errorMessage = 'Validation error. Please check all required fields are filled correctly.'
              }
            }
          }
        } else if (axiosError.response?.data) {
          const responseData = axiosError.response.data
          if (typeof responseData === 'string') {
            errorMessage = responseData
          } else if (typeof responseData === 'object') {
            if ('message' in responseData) {
              errorMessage = String(responseData.message)
            } else if ('error' in responseData) {
              errorMessage = String(responseData.error)
            } else if ('detail' in responseData) {
              errorMessage = String(responseData.detail)
            }
          }
        }
      }
      
      toast({
        title: 'Submission Failed',
        description: errorMessage,
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    
    if (file) {
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!validTypes.includes(file.type)) {
        toast({
          title: 'Error',
          description: 'Please upload a PDF or DOCX file',
          variant: 'destructive',
        })
        return
      }
      
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: 'Error',
          description: 'File size must be less than 5MB',
          variant: 'destructive',
        })
        return
      }
      
      setResumeFile(file)
    }
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Career opportunities at translation services company"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/70"></div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
            <Badge variant="outline" className="mb-4 bg-background/20 text-primary-foreground border-primary-foreground/30">
              Join Our Team
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-6xl">
              Apply for Translation Position
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/90">
              Join our global team of professional translators and help bridge language barriers worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-hero-warm bg-secondary dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className={`flex items-center gap-4 animate-fade-in-up delay-${(index + 1) * 200}`}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary">
                  <benefit.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-24 bg-secondary dark:bg-background/90">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Card className="animate-fade-in-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Application Form
              </CardTitle>
              <CardDescription>
                Please fill out the form below to apply for a translation position.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="first_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="First name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="last_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Last name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="MALE">Male</SelectItem>
                              <SelectItem value="FEMALE">Female</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="Email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="phone_number"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Phone number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="house_number"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>House Number</FormLabel>
                          <FormControl>
                            <Input placeholder="House number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="town"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Town/City</FormLabel>
                          <FormControl>
                            <Input placeholder="Town" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="postcode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Postcode</FormLabel>
                          <FormControl>
                            <Input placeholder="Postcode" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Resume Upload */}
                  <FormItem>
                    <FormLabel>Resume *</FormLabel>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <input
                        type="file"
                        id="resume"
                        accept=".pdf,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <label htmlFor="resume" className="cursor-pointer">
                        {resumeFile ? (
                          <div className="flex items-center justify-center space-x-2">
                            <FileText className="h-6 w-6 text-primary" />
                            <span className="font-medium text-foreground">{resumeFile.name}</span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setResumeFile(null)
                              }}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div>
                            <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                            <div className="mt-4 flex justify-center text-sm text-muted-foreground">
                              <span className="relative cursor-pointer rounded-md font-medium text-primary hover:text-primary/80">
                                Upload a file
                              </span>
                              <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              PDF or DOCX up to 5MB
                            </p>
                          </div>
                        )}
                      </label>
                    </div>
                    <FormDescription>
                      Upload your resume in PDF or DOCX format
                    </FormDescription>
                  </FormItem>

                  <FormField
                    control={form.control}
                    name="skills"
                    render={() => (
                      <FormItem>
                        <FormLabel>Translation Skills *</FormLabel>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {SKILLS_OPTIONS.map((skill) => (
                            <FormField
                              key={skill}
                              control={form.control}
                              name="skills"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={skill}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(skill)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, skill])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== skill
                                                )
                                              )
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      {skill}
                                    </FormLabel>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Languages You Work With *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="English, Spanish, French, etc." 
                            // value={languageInput}
                            value={field.value.join(', ')}
                          />
                        </FormControl>
                        <FormDescription>
                          Please list the languages you work with, separated by commas
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  /> */}
                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => {
                      const languages: string[] = field.value || []

                      const addLanguage = (value: string) => {
                        const lang = value.trim()
                        if (!lang) return
                        if (languages.includes(lang)) return

                        field.onChange([...languages, lang])
                      }

                      const removeLanguage = (lang: string) => {
                        field.onChange(languages.filter((l) => l !== lang))
                      }

                      return (
                        <FormItem>
                          <FormLabel>Languages You Work With *</FormLabel>

                          <FormControl>
                            <div className="flex flex-wrap items-center gap-2 rounded-md border px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
                              
                              {languages.map((lang) => (
                                <Badge
                                  key={lang}
                                  variant="secondary"
                                  className="flex items-center gap-1 p-2 border-border shadow-sm"
                                >
                                  {lang}
                                  <button
                                    type="button"
                                    onClick={() => removeLanguage(lang)}
                                    className="hover:text-destructive"
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                </Badge>
                              ))}

                              <input
                                type="text"
                                className="flex-1 min-w-[120px] bg-transparent outline-none placeholder:text-muted-foreground"
                                placeholder={languages.length === 0 ? "Type a language and press Enter" : ""}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault()
                                    addLanguage(e.currentTarget.value)
                                    e.currentTarget.value = ""
                                  }
                                }}
                              />
                            </div>
                          </FormControl>

                          <FormDescription>
                            Press Enter to add each language
                          </FormDescription>

                          <FormMessage />
                        </FormItem>
                      )
                    }}
                  />

                  <FormField
                    control={form.control}
                    name="dspi_certificate"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>I have a DSPI Certificate</FormLabel>
                          <FormDescription>
                            Check this box if you hold a Document Security and Protection Initiative certificate
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full group" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2" />
                    ) : (
                      <Briefcase className="mr-2 h-4 w-4" />
                    )}
                    Submit Application
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted dark:bg-background/90 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Have Questions?</h2>
          <p className="text-muted-foreground mb-8">
            Contact our HR team for more information about career opportunities
          </p>
          <Button variant="outline" className="dark:text-foreground text-foreground/65" asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </MainLayout>
  )
}
