from flask import Blueprint, request, jsonify
from src.models.user import db
from src.models.quiz import QuizResponse, QuizStatistics
from datetime import datetime
import json

quiz_bp = Blueprint('quiz', __name__)

@quiz_bp.route('/submit-quiz', methods=['POST'])
def submit_quiz():
    """Endpoint para receber e armazenar as respostas do quiz"""
    try:
        data = request.get_json()
        
        # Validar dados obrigatórios
        if not data or 'answers' not in data:
            return jsonify({'error': 'Dados de respostas são obrigatórios'}), 400
        
        # Criar nova resposta do quiz
        quiz_response = QuizResponse(
            participant_name=data.get('participant_name'),
            course=data.get('course'),
            is_anonymous=data.get('is_anonymous', False),
            completed_at=datetime.utcnow()
        )
        
        # Definir as respostas
        quiz_response.set_answers(data['answers'])
        
        # Salvar no banco de dados
        db.session.add(quiz_response)
        
        # Atualizar estatísticas
        for question_id, answer_index in data['answers'].items():
            # Procurar se já existe uma estatística para esta pergunta e opção
            stat = QuizStatistics.query.filter_by(
                question_id=int(question_id),
                option_index=answer_index
            ).first()
            
            if stat:
                stat.count += 1
            else:
                stat = QuizStatistics(
                    question_id=int(question_id),
                    option_index=answer_index,
                    count=1
                )
                db.session.add(stat)
        
        db.session.commit()
        
        return jsonify({
            'message': 'Quiz submetido com sucesso!',
            'quiz_id': quiz_response.id
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro ao processar quiz: {str(e)}'}), 500

@quiz_bp.route('/quiz-responses', methods=['GET'])
def get_quiz_responses():
    """Endpoint para obter todas as respostas do quiz"""
    try:
        responses = QuizResponse.query.order_by(QuizResponse.completed_at.desc()).all()
        return jsonify([response.to_dict() for response in responses]), 200
    except Exception as e:
        return jsonify({'error': f'Erro ao buscar respostas: {str(e)}'}), 500

@quiz_bp.route('/quiz-statistics', methods=['GET'])
def get_quiz_statistics():
    """Endpoint para obter estatísticas do quiz"""
    try:
        stats = QuizStatistics.query.all()
        
        # Organizar estatísticas por pergunta
        statistics = {}
        for stat in stats:
            question_id = str(stat.question_id)
            if question_id not in statistics:
                statistics[question_id] = {}
            statistics[question_id][stat.option_index] = stat.count
        
        # Calcular totais por pergunta
        for question_id in statistics:
            total = sum(statistics[question_id].values())
            statistics[question_id]['total'] = total
            
            # Calcular percentuais
            for option_index in statistics[question_id]:
                if option_index != 'total':
                    count = statistics[question_id][option_index]
                    percentage = (count / total * 100) if total > 0 else 0
                    statistics[question_id][f'percentage_{option_index}'] = round(percentage, 2)
        
        return jsonify({
            'statistics': statistics,
            'total_responses': QuizResponse.query.count()
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Erro ao buscar estatísticas: {str(e)}'}), 500

@quiz_bp.route('/quiz-response/<int:quiz_id>', methods=['GET'])
def get_quiz_response(quiz_id):
    """Endpoint para obter uma resposta específica do quiz"""
    try:
        response = QuizResponse.query.get_or_404(quiz_id)
        return jsonify(response.to_dict()), 200
    except Exception as e:
        return jsonify({'error': f'Erro ao buscar resposta: {str(e)}'}), 500

@quiz_bp.route('/health', methods=['GET'])
def health_check():
    """Endpoint para verificar se a API está funcionando"""
    return jsonify({
        'status': 'OK',
        'message': 'API do Quiz está funcionando',
        'timestamp': datetime.utcnow().isoformat()
    }), 200

