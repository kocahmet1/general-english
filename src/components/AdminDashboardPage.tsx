import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '../admin-dashboard.css';
import {
    Plus, Trash2, FileText, Database,
    BarChart3, AlertTriangle, Shield, UserSearch, LogIn, LogOut, Shuffle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from './AuthModal';
import { ActivityDashboard } from './ActivityDashboard';
import { StudentActivityReport } from './StudentActivityReport';
import { MixedGrammarQuizBuilder } from './MixedGrammarQuizBuilder';
import {
    getLocalExams,
    createLocalExam,
    deleteLocalExam,
} from '../services/localStorageService';
import { ImportExamModal } from './ImportExamModal';
import { sampleExamQuestions, sampleExamName, sampleExamDescription } from '../data/sampleExam';
import { parseExamText } from '../services/examService';

type Tab = 'students' | 'mixed-quiz' | 'exams' | 'activity';
const TABS: Tab[] = ['students', 'mixed-quiz', 'activity', 'exams'];

export const AdminDashboardPage: React.FC = () => {
    // The tab lives in the URL so a refresh or a shared link reopens the same view.
    const [params, setParams] = useSearchParams();
    // Firestore rules decide what the admin can read, so the page needs a signed-in account.
    const { user, logout } = useAuth();
    const [showLogin, setShowLogin] = useState(false);
    const activeTab: Tab = TABS.includes(params.get('tab') as Tab) ? params.get('tab') as Tab : 'students';
    const setActiveTab = (tab: Tab) => setParams(prev => {
        const next = new URLSearchParams(prev);
        next.set('tab', tab);
        return next;
    });
    const [exams, setExams] = useState(() => getLocalExams());
    const [showImport, setShowImport] = useState(false);
    const [importError, setImportError] = useState<string | null>(null);

    const loadExams = () => setExams(getLocalExams());

    const handleDelete = (id: string, name: string) => {
        if (window.confirm(`"${name}" sınavını silmek istediğinizden emin misiniz?`)) {
            deleteLocalExam(id);
            loadExams();
        }
    };

    const handleLoadSample = () => {
        createLocalExam(sampleExamName, sampleExamDescription, sampleExamQuestions);
        loadExams();
    };

    const handleImport = async (
        name: string,
        description: string,
        examText: string,
        answerKey: string
    ): Promise<boolean> => {
        try {
            const questions = parseExamText(examText, answerKey);
            if (questions.length === 0) { setImportError('Soru bulunamadı.'); return false; }
            createLocalExam(name, description, questions);
            loadExams();
            setShowImport(false);
            return true;
        } catch {
            setImportError('İçe aktarma sırasında hata oluştu.');
            return false;
        }
    };

    return (
        <div className="adm-page">
            {/* ── Header ── */}
            <header className="adm-header">
                <div className="adm-header__brand">
                    <Shield size={26} />
                    <span>Admin Paneli</span>
                </div>
                <div className="adm-header__account">
                    {user ? (
                        <>
                            <span className="adm-header__hint">Giriş: {user.email}</span>
                            <button className="adm-btn adm-btn--secondary adm-btn--sm" onClick={() => void logout()}>
                                <LogOut size={15} /> Çıkış
                            </button>
                        </>
                    ) : (
                        <button className="adm-btn adm-btn--primary adm-btn--sm" onClick={() => setShowLogin(true)}>
                            <LogIn size={15} /> Admin girişi
                        </button>
                    )}
                </div>
            </header>
            <AuthModal isOpen={showLogin} onClose={() => setShowLogin(false)} initialMode="login" />

            {/* ── Tab bar ── */}
            <div className="adm-tabs">
                <button
                    className={`adm-tab${activeTab === 'students' ? ' adm-tab--active' : ''}`}
                    onClick={() => setActiveTab('students')}
                >
                    <UserSearch size={17} />
                    Öğrenci Raporu
                </button>
                <button
                    className={`adm-tab${activeTab === 'mixed-quiz' ? ' adm-tab--active' : ''}`}
                    onClick={() => setActiveTab('mixed-quiz')}
                >
                    <Shuffle size={17} />
                    Karma Quiz Oluştur
                </button>
                <button
                    className={`adm-tab${activeTab === 'activity' ? ' adm-tab--active' : ''}`}
                    onClick={() => setActiveTab('activity')}
                >
                    <BarChart3 size={17} />
                    Kullanıcı Aktiviteleri
                </button>
                <button
                    className={`adm-tab${activeTab === 'exams' ? ' adm-tab--active' : ''}`}
                    onClick={() => setActiveTab('exams')}
                >
                    <FileText size={17} />
                    Sınav Yönetimi
                </button>
            </div>

            {/* ── Content ── */}
            <main className="adm-content">
                {activeTab === 'students' && <StudentActivityReport />}
                {activeTab === 'mixed-quiz' && (
                    <MixedGrammarQuizBuilder onRequestLogin={() => setShowLogin(true)} />
                )}
                {activeTab === 'activity' && <ActivityDashboard />}

                {activeTab === 'exams' && (
                    <div className="adm-exams">
                        {/* Actions */}
                        <div className="adm-exam-actions">
                            <button className="adm-btn adm-btn--primary" onClick={() => setShowImport(true)}>
                                <Plus size={18} /> Sınav Ekle
                            </button>
                            <button className="adm-btn adm-btn--secondary" onClick={handleLoadSample}>
                                <Database size={18} /> Örnek Sınav Yükle
                            </button>
                        </div>

                        {importError && (
                            <div className="adm-error">
                                <AlertTriangle size={16} /> {importError}
                            </div>
                        )}

                        {/* Exam list */}
                        {exams.length === 0 ? (
                            <div className="adm-empty">
                                <FileText size={48} />
                                <p>Henüz sınav eklenmemiş.</p>
                                <button className="adm-btn adm-btn--primary" onClick={() => setShowImport(true)}>
                                    İlk Sınavı Ekle
                                </button>
                            </div>
                        ) : (
                            <div className="adm-exam-list">
                                {exams.map(exam => (
                                    <div key={exam.id} className="adm-exam-item">
                                        <div className="adm-exam-item__info">
                                            <div className="adm-exam-item__name">{exam.name}</div>
                                            {exam.description && (
                                                <div className="adm-exam-item__desc">{exam.description}</div>
                                            )}
                                            <div className="adm-exam-item__meta">
                                                <span>{exam.questionCount} soru</span>
                                            </div>
                                        </div>
                                        <button
                                            className="adm-btn adm-btn--danger"
                                            onClick={() => handleDelete(exam.id, exam.name)}
                                        >
                                            <Trash2 size={16} /> Sil
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>

            {showImport && (
                <ImportExamModal
                    isOpen={showImport}
                    onClose={() => setShowImport(false)}
                    onImport={handleImport}
                />
            )}
        </div>
    );
};
