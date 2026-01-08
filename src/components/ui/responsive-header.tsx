import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useMediaQuery } from '../../hooks/use-media-query';

interface HeaderDrawerProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    drawerBtn: () => ReactNode;
    children: ReactNode;
}

interface DrawerContentProps {
    children: ReactNode;
}

export function HeaderDrawer({ open, setOpen, drawerBtn, children }: HeaderDrawerProps) {
    const isDesktop = useMediaQuery('(min-width: 768px)');

    return (
        <>
            <div onClick={() => setOpen(!open)}>{drawerBtn()}</div>

            <AnimatePresence>
                {open && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 bg-black/50 z-40"
                        />

                        {/* Drawer */}
                        <motion.div
                            initial={isDesktop ? { x: '100%' } : { y: '100%' }}
                            animate={isDesktop ? { x: 0 } : { y: 0 }}
                            exit={isDesktop ? { x: '100%' } : { y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className={`fixed z-50 bg-white dark:bg-black/95 backdrop-blur-md ${isDesktop
                                ? 'top-0 right-0 h-full w-[600px] border-l'
                                : 'bottom-0 left-0 right-0 h-[85vh] rounded-t-3xl border-t'
                                }`}
                        >
                            {children}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

export function DrawerContent({ children }: DrawerContentProps) {
    return <div className="h-full overflow-y-auto p-6">{children}</div>;
}
