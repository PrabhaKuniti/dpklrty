import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const QuizDisplay = ({ quizData }) => {
  if (!quizData) return null;

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'hard':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6" data-testid="quiz-display">
      {/* Header Card */}
      <Card className="bg-white/95 backdrop-blur-sm border-slate-200 shadow-lg card-enter">
        <CardHeader>
          <CardTitle className="text-3xl mb-2">{quizData.title}</CardTitle>
          <p className="text-slate-700 leading-relaxed">{quizData.summary}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Key Entities */}
          {quizData.key_entities && Object.keys(quizData.key_entities).length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-3">Key Entities</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quizData.key_entities.people?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-2">People</p>
                    <div className="flex flex-wrap gap-2">
                      {quizData.key_entities.people.map((person, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                          {person}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                {quizData.key_entities.organizations?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-2">Organizations</p>
                    <div className="flex flex-wrap gap-2">
                      {quizData.key_entities.organizations.map((org, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-purple-50 text-purple-700 border-purple-200">
                          {org}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                {quizData.key_entities.locations?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-2">Locations</p>
                    <div className="flex flex-wrap gap-2">
                      {quizData.key_entities.locations.map((location, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                          {location}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Sections */}
          {quizData.sections && quizData.sections.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Article Sections</h3>
              <div className="flex flex-wrap gap-2">
                {quizData.sections.map((section, idx) => (
                  <Badge key={idx} variant="outline" className="bg-slate-50">
                    {section}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quiz Questions */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Quiz Questions ({quizData.quiz?.length || 0})</h2>
        {quizData.quiz && quizData.quiz.map((question, idx) => (
          <Card key={idx} className="bg-white/95 backdrop-blur-sm border-slate-200 shadow-md hover:shadow-lg transition-shadow quiz-card card-enter" data-testid={`quiz-question-${idx}`}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm">
                      {idx + 1}
                    </span>
                    <Badge className={getDifficultyColor(question.difficulty)}>
                      {question.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl leading-relaxed">{question.question}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {question.options && question.options.map((option, optIdx) => {
                  const isCorrect = option === question.answer;
                  return (
                    <div
                      key={optIdx}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        isCorrect
                          ? 'bg-green-50 border-green-300'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                      data-testid={`question-${idx}-option-${optIdx}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center text-xs font-semibold">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className={`flex-1 ${isCorrect ? 'font-semibold text-green-900' : 'text-slate-700'}`}>
                          {option}
                          {isCorrect && (
                            <span className="ml-2 text-green-600">✓</span>
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Separator />

              {/* Explanation */}
              {question.explanation && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4" data-testid={`question-${idx}-explanation`}>
                  <p className="text-sm font-semibold text-blue-900 mb-1">Explanation</p>
                  <p className="text-sm text-blue-800 leading-relaxed">{question.explanation}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Related Topics */}
      {quizData.related_topics && quizData.related_topics.length > 0 && (
        <Card className="bg-white/95 backdrop-blur-sm border-slate-200 shadow-lg card-enter">
          <CardHeader>
            <CardTitle className="text-xl">Related Topics for Further Reading</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {quizData.related_topics.map((topic, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg hover:shadow-md transition-shadow"
                  data-testid={`related-topic-${idx}`}
                >
                  <a
                    href={`https://en.wikipedia.org/wiki/${topic.replace(/ /g, '_')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-700 hover:text-indigo-900 font-medium flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {topic}
                  </a>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default QuizDisplay;