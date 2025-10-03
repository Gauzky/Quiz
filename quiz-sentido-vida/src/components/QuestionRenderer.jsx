import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Checkbox } from '@/components/ui/checkbox.jsx';

const QuestionRenderer = ({ question, currentAnswer, onAnswerChange }) => {
  const [localAnswer, setLocalAnswer] = useState(currentAnswer);

  useEffect(() => {
    setLocalAnswer(currentAnswer);
  }, [currentAnswer]);

  const handleTrueFalseChange = (statementIndex, value) => {
    const newAnswer = { ...(localAnswer || {}) };
    newAnswer[statementIndex] = value;
    setLocalAnswer(newAnswer);
    onAnswerChange(question.id, newAnswer);
  };

  const handleMultipleChoiceSingle = (optionIndex) => {
    setLocalAnswer(optionIndex);
    onAnswerChange(question.id, optionIndex);
  };

  const handleMultipleChoiceMultiple = (optionIndex) => {
    const newAnswer = new Set(localAnswer || []);
    if (newAnswer.has(optionIndex)) {
      newAnswer.delete(optionIndex);
    } else {
      newAnswer.add(optionIndex);
    }
    const sortedAnswer = Array.from(newAnswer).sort((a, b) => a - b);
    setLocalAnswer(sortedAnswer);
    onAnswerChange(question.id, sortedAnswer);
  };

  const handleOpenEndedChange = (e) => {
    setLocalAnswer(e.target.value);
    onAnswerChange(question.id, e.target.value);
  };

  const handleFillInTheBlankChange = (blankIndex, e) => {
    const newAnswer = [...(localAnswer || Array(question.blanks.length).fill(''))];
    newAnswer[blankIndex] = e.target.value;
    setLocalAnswer(newAnswer);
    onAnswerChange(question.id, newAnswer);
  };

  const handleAssociationChange = (itemIndex, matchIndex) => {
    const newAnswer = [...(localAnswer || Array(question.items.length).fill(null))];
    newAnswer[itemIndex] = matchIndex;
    setLocalAnswer(newAnswer);
    onAnswerChange(question.id, newAnswer);
  };

  switch (question.type) {
    case 'true_false':
      return (
        <div className="space-y-4">
          {question.statements.map((statement, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
              <p className="text-lg text-gray-200">{statement.text}</p>
              <div className="flex space-x-4">
                <Button
                  onClick={() => handleTrueFalseChange(index, true)}
                  className={`px-4 py-2 rounded-md ${localAnswer && localAnswer[index] === true ? 'bg-green-500' : 'bg-gray-600 hover:bg-green-400'}`}
                >
                  Verdadeiro
                </Button>
                <Button
                  onClick={() => handleTrueFalseChange(index, false)}
                  className={`px-4 py-2 rounded-md ${localAnswer && localAnswer[index] === false ? 'bg-red-500' : 'bg-gray-600 hover:bg-red-400'}`}
                >
                  Falso
                </Button>
              </div>
            </div>
          ))}
        </div>
      );
    case 'multiple_choice_single':
      return (
        <div className="grid gap-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleMultipleChoiceSingle(index)}
              className={`option-button text-left ${localAnswer === index ? 'selected' : ''}`}
            >
              {String.fromCharCode(65 + index)}) {option}
            </button>
          ))}
        </div>
      );
    case 'multiple_choice_multiple':
      return (
        <div className="grid gap-3">
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-white/10 rounded-lg">
              <Checkbox
                id={`mc-multi-${index}`}
                checked={localAnswer && localAnswer.includes(index)}
                onCheckedChange={() => handleMultipleChoiceMultiple(index)}
              />
              <label htmlFor={`mc-multi-${index}`} className="text-lg text-gray-200 cursor-pointer">
                {String.fromCharCode(65 + index)}) {option}
              </label>
            </div>
          ))}
        </div>
      );
    case 'open_ended':
      return (
        <textarea
          className="w-full p-3 rounded-lg bg-white/10 text-gray-200 border border-gray-600 focus:border-purple-500 focus:ring focus:ring-purple-500 focus:ring-opacity-50"
          rows="5"
          placeholder="Digite sua resposta aqui..."
          value={localAnswer || ''}
          onChange={handleOpenEndedChange}
        ></textarea>
      );
    case 'fill_in_the_blank':
      return (
        <div className="text-lg text-gray-200 leading-relaxed">
          <span>{question.text_before}</span>
          {question.blanks.map((blank, index) => (
            <React.Fragment key={index}>
              <Input
                type="text"
                className="w-32 mx-2 p-1 text-center bg-white/10 text-gray-200 border-b border-gray-400 focus:border-purple-500 focus:outline-none"
                placeholder="______"
                value={(localAnswer && localAnswer[index]) || ''}
                onChange={(e) => handleFillInTheBlankChange(index, e)}
              />
              <span>{question.text_after.split('_______')[index] || ''}</span>
            </React.Fragment>
          ))}
        </div>
      );
    case 'association':
      return (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-purple-300">Itens</h3>
            {question.items.map((item, itemIndex) => (
              <div key={itemIndex} className="p-3 bg-white/10 rounded-lg text-lg text-gray-200">
                {itemIndex + 1}. {item}
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-pink-300">Associações</h3>
            {question.matches.map((match, matchIndex) => (
              <div key={matchIndex} className="flex items-center p-3 bg-white/10 rounded-lg">
                <Input
                  type="number"
                  min="1"
                  max={question.items.length}
                  className="w-16 p-1 text-center bg-white/10 text-gray-200 border-b border-gray-400 focus:border-pink-500 focus:outline-none mr-3"
                  value={(localAnswer && localAnswer[matchIndex]) || ''}
                  onChange={(e) => handleAssociationChange(matchIndex, parseInt(e.target.value) - 1)}
                />
                <span className="text-lg text-gray-200">{match}</span>
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return <p className="text-red-500">Tipo de pergunta desconhecido: {question.type}</p>;
  }
};

export default QuestionRenderer;


