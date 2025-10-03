from src.models.user import db
from datetime import datetime
import json

class QuizResponse(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    participant_name = db.Column(db.String(100), nullable=True)  # Pode ser nulo se anônimo
    course = db.Column(db.String(50), nullable=True)  # Curso selecionado
    is_anonymous = db.Column(db.Boolean, default=False)
    answers = db.Column(db.Text, nullable=False)  # JSON string com as respostas
    completed_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        name = self.participant_name if not self.is_anonymous else "Anônimo"
        return f'<QuizResponse {name} - {self.completed_at}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'participant_name': self.participant_name if not self.is_anonymous else None,
            'course': self.course,
            'is_anonymous': self.is_anonymous,
            'answers': json.loads(self.answers) if self.answers else {},
            'completed_at': self.completed_at.isoformat() if self.completed_at else None
        }
    
    def set_answers(self, answers_dict):
        """Converte o dicionário de respostas para JSON string"""
        self.answers = json.dumps(answers_dict)
    
    def get_answers(self):
        """Retorna as respostas como dicionário"""
        return json.loads(self.answers) if self.answers else {}

class QuizStatistics(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    question_id = db.Column(db.Integer, nullable=False)
    option_index = db.Column(db.Integer, nullable=False)
    count = db.Column(db.Integer, default=1)
    
    def __repr__(self):
        return f'<QuizStatistics Q{self.question_id} Option{self.option_index}: {self.count}>'
    
    def to_dict(self):
        return {
            'question_id': self.question_id,
            'option_index': self.option_index,
            'count': self.count
        }

