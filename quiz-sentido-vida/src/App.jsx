import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Heart, Star, Sparkles } from 'lucide-react'
import './App.css'
import QuestionRenderer from './components/QuestionRenderer.jsx'

// Importando os GIFs
import gif1 from './assets/KN0UgbgHW4jc.gif'
import gif2 from './assets/J5fWVENSPuRt.gif'
import gif3 from './assets/QQWp9OMHw29m.gif'
import gif4 from './assets/Q9ZH8wjVK7bf.gif'
import gif5 from './assets/Q1LJ4L5QcOgN.gif'

const questions = [
  {
    "id": 1,
    "question": "Qual das afirmações sobre o sentido da vida é VERDADEIRA?",
    "options": [
      "O sentido da vida é igual para todas as pessoas.",
      "Valorizar a vida envolve cuidar do corpo, da mente e das relações.",
      "Só encontramos sentido na vida quando alcançamos sucesso financeiro.",
      "O respeito à diversidade NÃO faz parte da valorização da vida."
    ]
  },
  {
    "id": 2,
    "question": "O sentido da vida pode ser construído principalmente:",
    "options": [
      "Apenas por meio de conquistas materiais",
      "Através de valores, propósito, relações e experiências significativas",
      "Unicamente seguindo o que os outros esperam de nós",
      "Somente pela busca de prazer imediato"
    ]
  },
  {
    "id": 3,
    "question": "Qual atitude simples do dia a dia melhor demonstra valorização da vida?",
    "options": [
      "Ignorar os sentimentos alheios",
      "Praticar a gratidão e o respeito",
      "Focar apenas em suas próprias necessidades",
      "Evitar contato com a natureza"
    ]
  },
  {
    "id": 4,
    "question": "Complete: 'Encontrar sentido na vida é reconhecer que nossos _______ e _______ dão direção às nossas escolhas.'",
    "options": [
      "medos e inseguranças",
      "valores e sonhos",
      "bens e posses",
      "deveres e obrigações"
    ]
  },
  {
    "id": 5,
    "question": "Qual das opções NÃO é um exemplo de valorização da vida?",
    "options": [
      "Praticar empatia e solidariedade",
      "Cuidar da saúde física e emocional",
      "Valorizar o tempo com família e amigos",
      "Isolar-se completamente da sociedade"
    ]
  },
  {
    "id": 6,
    "question": "Associe: 'Encontrar motivação e direção' corresponde a:",
    "options": [
      "Respeitar o próximo",
      "Cuidar de si mesmo",
      "Ter um propósito",
      "Viver com gratidão"
    ]
  },
  {
    "id": 7,
    "question": "Por que o respeito à vida do outro está ligado à valorização da nossa própria vida?",
    "options": [
      "Porque nos torna superiores aos outros",
      "Porque promove relações saudáveis e um ambiente de paz",
      "Porque nos permite controlar as ações alheias",
      "Porque nos isenta de responsabilidades pessoais"
    ]
  },
  {
    "id": 8,
    "question": "Qual das afirmações sobre o valor da vida é FALSA?",
    "options": [
      "A vida só tem valor quando conquistamos grandes realizações.",
      "Ter momentos de lazer e descanso também faz parte da valorização da vida.",
      "O sentido da vida pode mudar ao longo do tempo, conforme nossas experiências.",
      "Respeitar a natureza é uma forma de valorizar a vida."
    ]
  },
  {
    "id": 9,
    "question": "Qual das atitudes NÃO contribui para dar sentido à vida?",
    "options": [
      "Ter clareza de valores pessoais",
      "Desenvolver empatia",
      "Ignorar sentimentos e emoções",
      "Buscar crescimento pessoal"
    ]
  },
  {
    "id": 10,
    "question": "Associe: 'Ouvir um amigo em dificuldade' corresponde a qual valor?",
    "options": [
      "Solidariedade",
      "Cuidado com a saúde",
      "Propósito",
      "Empatia"
    ]
  },
  {
    "id": 11,
    "question": "Qual situação melhor representa a valorização da vida?",
    "options": [
      "Focar apenas em acumular bens materiais",
      "Cuidar de alguém querido em um momento difícil",
      "Passar o tempo isolado de tudo e todos",
      "Reclamar constantemente das dificuldades"
    ]
  },
  {
    "id": 12,
    "question": "Complete: 'Respeitar a vida significa reconhecer a _______ de cada pessoa e cultivar atitudes de _______ e cuidado.'",
    "options": [
      "fragilidade / medo",
      "dignidade / respeito",
      "individualidade / competição",
      "superioridade / dominação"
    ]
  },
  {
    "id": 13,
    "question": "Por que o sentido da vida está ligado a escolhas e valores pessoais?",
    "options": [
      "Porque a vida é predeterminada e não podemos mudá-la",
      "Porque são nossas escolhas e valores que direcionam a vida, dando significado ao que fazemos",
      "Porque o sentido da vida é imposto pela sociedade",
      "Porque não temos controle sobre o nosso destino"
    ]
  },
  {
    "id": 14,
    "question": "Qual a melhor forma de encontrar um propósito duradouro na vida?",
    "options": [
      "Seguir cegamente as expectativas dos outros",
      "Buscar prazeres momentâneos sem reflexão",
      "Conectar-se com seus valores, paixões e contribuir para algo maior que si mesmo",
      "Evitar qualquer tipo de desafio ou mudança"
    ]
  }
];

const gifs = [gif1, gif2, gif3, gif4, gif5];

function App() {
  const [currentScreen, setCurrentScreen] = useState('start') // start, quiz, result
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [userName, setUserName] = useState('')
  const [userCourse, setUserCourse] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(false)

  const handleStart = () => {
    setCurrentScreen('quiz')
  }

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleNext = async () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      // Último pergunta - enviar dados para a API
      await submitQuizToAPI()
    }
  }

  const submitQuizToAPI = async () => {
    try {
      const quizData = {
        participant_name: isAnonymous ? null : userName,
        course: userCourse,
        is_anonymous: isAnonymous,
        answers: answers
      }

      const response = await fetch('/api/submit-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quizData)
      })

      if (response.ok) {
        const result = await response.json()
        console.log("Quiz submetido com sucesso:", result)
        setCurrentScreen("result") // Mudar para a tela de resultados após o sucesso
      } else {
        console.error("Erro ao submeter quiz:", response.statusText)
      }
    } catch (error) {
      console.error('Erro ao conectar com a API:', error)
    }
  }

  const handleRestart = () => {
    setCurrentScreen('start')
    setCurrentQuestion(0)
    setAnswers({})
    setUserName('')
    setUserCourse('')
    setIsAnonymous(false)
  }

  const getMotivationalMessage = () => {
    const messages = [
      "Você demonstra uma profunda conexão com o sentido da vida! Continue buscando crescimento e propósito em cada dia.",
      "Suas respostas revelam uma pessoa reflexiva e consciente. A vida ganha mais significado quando vivemos com intenção.",
      "Você tem uma visão inspiradora sobre a vida! Sua jornada de autoconhecimento é um exemplo para outros.",
      "Suas escolhas mostram sabedoria e maturidade emocional. Continue valorizando cada momento e experiência.",
      "Você entende que a vida é uma jornada de aprendizado constante. Sua perspectiva positiva é transformadora!"
    ]
    return messages[Math.floor(Math.random() * messages.length)]
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (currentScreen === 'start') {
    return (
      <div className="quiz-container">
        <div className="max-w-2xl mx-auto">
          <Card className="quiz-card animate-fade-in">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Heart className="w-16 h-16 text-pink-500 animate-pulse" />
              </div>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Quiz: Valorização e Sentido da Vida
              </CardTitle>
              <p className="text-lg text-gray-600 mt-4">
                Descubra mais sobre sua perspectiva de vida através de 14 perguntas reflexivas e motivadoras
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="gif-container">
                <img 
                  src={gifs[0]} 
                  alt="Motivacional" 
                  className="w-full h-48 object-cover"
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <input
                    type="checkbox"
                    id="anonymous"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <label htmlFor="anonymous" className="text-sm font-medium">
                    Participar anonimamente
                  </label>
                </div>

                {!isAnonymous && (
                  <Input
                    placeholder="Digite seu nome"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="input-field"
                  />
                )}

                <Select value={userCourse} onValueChange={setUserCourse}>
                  <SelectTrigger className="input-field">
                    <SelectValue placeholder="Selecione seu curso (opcional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="administracao">Administração</SelectItem>
                    <SelectItem value="psicologia">Psicologia</SelectItem>
                    <SelectItem value="medicina">Medicina</SelectItem>
                    <SelectItem value="engenharia">Engenharia</SelectItem>
                    <SelectItem value="direito">Direito</SelectItem>
                    <SelectItem value="educacao">Educação</SelectItem>
                    <SelectItem value="tecnologia">Tecnologia</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handleStart}
                className="start-button w-full"
                size="lg"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Iniciar Quiz
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (currentScreen === 'quiz') {
    const question = questions[currentQuestion]
    const currentGif = gifs[currentQuestion % gifs.length]

    return (
      <div className="quiz-container">
        <div className="max-w-3xl mx-auto">
          <Card className="quiz-card animate-fade-in">
            <CardHeader>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-gray-600">
                  Pergunta {currentQuestion + 1} de {questions.length}
                </span>
                <span className="text-sm font-medium text-gray-600">
                  {isAnonymous ? 'Anônimo' : userName || 'Participante'}
                </span>
              </div>
              <Progress value={progress} className="mb-4" />
              <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="gif-container">
                <img 
                  src={currentGif} 
                  alt="Reflexão" 
                  className="w-full h-48 object-cover"
                />
              </div>

              <div className="question-card animate-bounce-in">
                <h2 className="text-2xl font-bold mb-6">{question.question}</h2>
                <QuestionRenderer
                  question={question}
                  currentAnswer={answers[question.id]}
                  onAnswerChange={handleAnswer}
                />
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={handleNext}
                  disabled={!answers[question.id] || (Array.isArray(answers[question.id]) && answers[question.id].length === 0) || (typeof answers[question.id] === 'object' && Object.keys(answers[question.id]).length === 0)}
                  className="start-button"
                  size="lg"
                >
                  {currentQuestion === questions.length - 1 ? 'Finalizar' : 'Próxima'}
                  <Star className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (currentScreen === 'result') {
    return (
      <div className="quiz-container">
        <div className="max-w-2xl mx-auto">
          <Card className="result-card animate-fade-in">
            <CardContent className="text-center space-y-6 p-8">
              <div className="flex justify-center mb-6">
                <Sparkles className="w-20 h-20 text-yellow-300 animate-pulse" />
              </div>
              
              <h1 className="text-4xl font-bold mb-4">
                Parabéns, {isAnonymous ? 'Participante' : userName || 'Participante'}!
              </h1>
              
              <div className="gif-container">
                <img 
                  src={gifs[4]} 
                  alt="Celebração" 
                  className="w-full h-48 object-cover"
                />
              </div>

              <div className="bg-white/20 rounded-lg p-6 backdrop-blur-sm">
                <p className="text-xl leading-relaxed">
                  {getMotivationalMessage()}
                </p>
              </div>

              <div className="text-lg">
                <p>Você respondeu todas as {questions.length} perguntas!</p>
                {userCourse && (
                  <p className="mt-2">Curso: {userCourse}</p>
                )}
              </div>

              <div className="space-y-4">
                <Button
                  onClick={handleRestart}
                  className="start-button"
                  size="lg"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Refazer Quiz
                </Button>
              </div>

              <div className="text-sm opacity-80">
                <p>Obrigado por participar desta reflexão sobre o sentido da vida!</p>
                <p>Continue buscando crescimento e propósito em sua jornada.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }
}

export default App

