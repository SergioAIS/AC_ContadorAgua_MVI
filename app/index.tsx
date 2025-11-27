import React, { useReducer } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet,
  SafeAreaView,
  StatusBar
} from 'react-native';

// TIPOS
type HistoryItem = {
  id: number;
  timestamp: string;
};

type State = {
  waterCount: number;
  goal: number;
  history: HistoryItem[];
};

type Action = 
  | { type: 'ADD_GLASS' }
  | { type: 'REMOVE_GLASS' }
  | { type: 'RESET_DAY' }
  | { type: 'SET_GOAL'; payload: number };

// Modelo
const initialState: State = {
  waterCount: 0,
  goal: 8,
  history: []
};

// Intent
const Intent = {
  ADD_GLASS: 'ADD_GLASS' as const,
  REMOVE_GLASS: 'REMOVE_GLASS' as const,
  RESET_DAY: 'RESET_DAY' as const,
  SET_GOAL: 'SET_GOAL' as const
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case Intent.ADD_GLASS:
      return {
        ...state,
        waterCount: state.waterCount + 1,
        history: [
          ...state.history,
          { 
            id: Date.now(), 
            timestamp: new Date().toLocaleTimeString() 
          }
        ]
      };

    case Intent.REMOVE_GLASS:
      if (state.waterCount > 0) {
        return {
          ...state,
          waterCount: state.waterCount - 1,
          history: state.history.slice(0, -1)
        };
      }
      return state;

    case Intent.RESET_DAY:
      return {
        ...state,
        waterCount: 0,
        history: []
      };

    case Intent.SET_GOAL:
      return {
        ...state,
        goal: action.payload
      };

    default:
      return state;
  }
};

// View
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addGlass = () => dispatch({ type: Intent.ADD_GLASS });
  const removeGlass = () => dispatch({ type: Intent.REMOVE_GLASS });
  const resetDay = () => dispatch({ type: Intent.RESET_DAY });

  const progress = Math.min((state.waterCount / state.goal) * 100, 100);
  const isGoalReached = state.waterCount >= state.goal;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>💧 Contador de Agua</Text>
        <Text style={styles.subtitle}>Mantente hidratado</Text>
      </View>

      <View style={styles.counterSection}>
        <Text style={styles.glassIcon}>🥤</Text>
        <Text style={styles.counterText}>{state.waterCount}</Text>
        <Text style={styles.goalText}>de {state.goal} vasos</Text>
        
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{Math.round(progress)}% completado</Text>

        {isGoalReached && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🎉 ¡Meta alcanzada!</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.addButton]} 
          onPress={addGlass}
        >
          <Text style={styles.buttonText}>➕ Agregar Vaso</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.removeButton]} 
          onPress={removeGlass}
          disabled={state.waterCount === 0}
        >
          <Text style={[
            styles.buttonText, 
            state.waterCount === 0 && styles.disabledText
          ]}>
            ➖ Quitar Vaso
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.resetButton]} 
          onPress={resetDay}
        >
          <Text style={styles.buttonText}>🔄 Reiniciar Día</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>📋 Historial de hoy</Text>
        <ScrollView style={styles.historyList}>
          {state.history.length === 0 ? (
            <Text style={styles.emptyText}>Aún no has bebido agua hoy</Text>
          ) : (
            state.history.map((item: HistoryItem, index: number) => (
              <View key={item.id} style={styles.historyItem}>
                <Text style={styles.historyNumber}>Vaso #{index + 1}</Text>
                <Text style={styles.historyTime}>{item.timestamp}</Text>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1565C0',
  },
  subtitle: {
    fontSize: 16,
    color: '#42A5F5',
    marginTop: 5,
  },
  counterSection: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  glassIcon: {
    fontSize: 60,
  },
  counterText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#1565C0',
    marginVertical: 10,
  },
  goalText: {
    fontSize: 18,
    color: '#757575',
    marginBottom: 20,
  },
  progressBarContainer: {
    width: '100%',
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#42A5F5',
  },
  progressText: {
    fontSize: 14,
    color: '#757575',
  },
  badge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 15,
  },
  badgeText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 20,
    gap: 10,
  },
  button: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#42A5F5',
  },
  removeButton: {
    backgroundColor: '#FF7043',
  },
  resetButton: {
    backgroundColor: '#78909C',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disabledText: {
    opacity: 0.5,
  },
  historySection: {
    flex: 1,
    marginTop: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 10,
  },
  historyList: {
    flex: 1,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  historyNumber: {
    fontSize: 16,
    color: '#424242',
    fontWeight: '600',
  },
  historyTime: {
    fontSize: 14,
    color: '#757575',
  },
  emptyText: {
    textAlign: 'center',
    color: '#9E9E9E',
    fontSize: 14,
    marginTop: 20,
  },
});