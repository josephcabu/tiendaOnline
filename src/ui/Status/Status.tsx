import './Status.scss';

type StatusProps = { 
    kind: 'loading' | 'error' | 'info';
    label?: string;
    message?: string;
    onRetry?: () => void
};

export function Status({ kind, label = 'Cargando…', message, onRetry }: StatusProps) {
    if (kind === 'loading') return <div className="status" role="status" aria-live="polite">{label}</div>;
    if (kind === 'error') {
        return (
            <div className="status status--error" role="alert">
                <p>{message ?? 'Ocurrió un error'}</p>
                {onRetry && <div className="status__actions"><button onClick={onRetry}>Reintentar</button></div>}
            </div>
        );
    }
    return <div className="status" role="status">{message}</div>;
}