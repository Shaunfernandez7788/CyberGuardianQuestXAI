import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
<<<<<<< HEAD
import { Shield, Zap, AlertTriangle, Trophy, Play, Pause, RotateCcw, Coins, Target, Flame, Timer } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { GameService } from '@/services/gameService';
import { updatePlayerStats } from '@/services/playerService';

// Interfaces
=======
import { Shield, Zap, AlertTriangle, Trophy, Play, Pause, RotateCcw, Coins, Target, Flame } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
interface GameState {
  score: number;
  level: number;
  health: number;
  maxHealth: number;
  threats: Threat[];
  defenses: Defense[];
  powerUps: PowerUp[];
  gameRunning: boolean;
  gameOver: boolean;
  wave: number;
  nextWaveIn: number;
  money: number;
  threatsKilled: number;
  accuracy: number;
  comboMultiplier: number;
  lastKillTime: number;
}
<<<<<<< HEAD
=======

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
interface Threat {
  id: string;
  type: 'virus' | 'phishing' | 'malware' | 'ddos' | 'ransomware' | 'trojan';
  x: number;
  y: number;
  speed: number;
  health: number;
  maxHealth: number;
  damage: number;
  color: string;
  size: number;
  direction: number;
  reward: number;
  stunned: number;
}
<<<<<<< HEAD
// MODIFIED: Added createdAt to track tower lifespan
=======

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
interface Defense {
  id: string;
  type: 'firewall' | 'antivirus' | 'encryption' | 'backup' | 'scanner' | 'honeypot';
  x: number;
  y: number;
  range: number;
  damage: number;
  cooldown: number;
  maxCooldown: number;
  color: string;
  size: number;
  level: number;
  kills: number;
  specialEffect?: string;
<<<<<<< HEAD
  createdAt: number; // Timestamp for when the tower was created
}
=======
}

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
interface PowerUp {
  id: string;
  type: 'shield' | 'speed' | 'damage' | 'health';
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
}
<<<<<<< HEAD
=======

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

const CANVAS_WIDTH = 1100;
const CANVAS_HEIGHT = 500;
const GAME_SPEED = 60; // FPS
<<<<<<< HEAD
const TOWER_LIFESPAN = 25000; // 25 seconds in milliseconds

interface Props {
  onGameComplete?: (score: number, level: number, wave: number) => void;
  playerName?: string;
}

export const CyberDefenseGame: React.FC<Props> = ({ onGameComplete, playerName }) => {
=======


const persistStats = (score: number) => {
  const prevHighScore = Number(localStorage.getItem("cyberGameHighScore") || 0);
  const prevTotalGames = Number(localStorage.getItem("cyberGameTotalGames") || 0);
  const prevTotalScore = Number(localStorage.getItem("cyberGameTotalScore") || 0);

  localStorage.setItem("cyberGameHighScore", Math.max(prevHighScore, score).toString());
  localStorage.setItem("cyberGameTotalGames", (prevTotalGames + 1).toString());
  localStorage.setItem("cyberGameTotalScore", (prevTotalScore + score).toString());
};

interface Props {
  onGameComplete?: (score: number, level: number, wave: number) => void;
}

export const CyberDefenseGame: React.FC<Props> = ({ onGameComplete }) => {
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    level: 1,
    health: 100,
    maxHealth: 100,
    threats: [],
    defenses: [],
    powerUps: [],
    gameRunning: false,
    gameOver: false,
    wave: 1,
    nextWaveIn: 0,
    money: 100,
    threatsKilled: 0,
    accuracy: 100,
    comboMultiplier: 1,
    lastKillTime: 0,
  });
<<<<<<< HEAD
  
  const [highScore, setHighScore] = useState(0);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  
  const [particles, setParticles] = useState<Particle[]>([]);
  const [selectedDefense, setSelectedDefense] = useState<'firewall' | 'antivirus' | 'encryption' | 'backup' | 'scanner' | 'honeypot'>('firewall');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const [hasStarted, setHasStarted] = useState(false);
  // NEW: State for the oldest tower's lifespan timer
  const [oldestTowerTimeLeft, setOldestTowerTimeLeft] = useState(TOWER_LIFESPAN);
  // NEW: State for game session ID
  const [sessionId, setSessionId] = useState<string | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    const storedHighScore = Number(localStorage.getItem("cyberGameHighScore") || 0);
    setHighScore(storedHighScore);
  }, []);

=======
  const [particles, setParticles] = useState<Particle[]>([]);
  const [selectedDefense, setSelectedDefense] = useState<'firewall' | 'antivirus' | 'encryption' | 'backup' | 'scanner' | 'honeypot'>('firewall');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { toast } = useToast();

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
  const threatTypes = {
    virus: { color: '#ff4444', size: 20, speed: 2, health: 30, damage: 15, reward: 25 },
    phishing: { color: '#ff8800', size: 25, speed: 1.5, health: 20, damage: 10, reward: 20 },
    malware: { color: '#aa44ff', size: 30, speed: 1, health: 50, damage: 25, reward: 40 },
    ddos: { color: '#4444ff', size: 35, speed: 3, health: 40, damage: 20, reward: 35 },
    ransomware: { color: '#ff0080', size: 40, speed: 0.8, health: 80, damage: 35, reward: 60 },
    trojan: { color: '#008080', size: 15, speed: 4, health: 15, damage: 8, reward: 15 },
  };

  const defenseTypes = {
    firewall: { color: '#00ff00', size: 40, range: 80, damage: 25, cooldown: 30, cost: 50, description: "Basic perimeter defense" },
    antivirus: { color: '#00ffff', size: 35, range: 60, damage: 35, cooldown: 45, cost: 75, description: "High damage scanner" },
    encryption: { color: '#ffff00', size: 30, range: 100, damage: 20, cooldown: 20, cost: 100, description: "Long range protector" },
    backup: { color: '#ff00ff', size: 25, range: 50, damage: 15, cooldown: 15, cost: 30, description: "Fast attack speed" },
    scanner: { color: '#ff6600', size: 32, range: 70, damage: 30, cooldown: 35, cost: 90, description: "Area effect damage" },
    honeypot: { color: '#9966ff', size: 28, range: 90, damage: 40, cooldown: 60, cost: 120, description: "Traps and slows enemies" },
  };

<<<<<<< HEAD
  // MODIFIED: spawnThreat now accepts the current wave to increase speed
  const spawnThreat = useCallback((wave: number) => {
=======
  const spawnThreat = useCallback(() => {
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    const types = Object.keys(threatTypes) as (keyof typeof threatTypes)[];
    const type = types[Math.floor(Math.random() * types.length)];
    const config = threatTypes[type];
    
<<<<<<< HEAD
    // NEW: Threat speed increases based on the wave number
    const speedMultiplier = 1 + (wave - 1) * 0.05; // 5% speed increase per wave
    
=======
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    const threat: Threat = {
      id: Date.now().toString() + Math.random(),
      type,
      x: Math.random() * CANVAS_WIDTH,
      y: -config.size,
<<<<<<< HEAD
      speed: (config.speed + Math.random() * 0.5) * speedMultiplier,
=======
      speed: config.speed + Math.random() * 0.5,
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      health: config.health,
      maxHealth: config.health,
      damage: config.damage,
      color: config.color,
      size: config.size,
      direction: Math.random() * 0.5 - 0.25,
      reward: config.reward,
      stunned: 0,
    };
    
    return threat;
  }, []);

<<<<<<< HEAD
  // MODIFIED: spawnWave now passes the wave number to spawnThreat
  const spawnWave = useCallback((waveNumber: number) => {
    const threatCount = Math.min(3 + waveNumber * 2, 15);
=======
  const spawnWave = useCallback((waveNumber: number) => {
    const threatCount = Math.min(3 + waveNumber * 2, 15);
    const newThreats: Threat[] = [];
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    
    for (let i = 0; i < threatCount; i++) {
      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
<<<<<<< HEAD
          threats: [...prev.threats, spawnThreat(waveNumber)],
=======
          threats: [...prev.threats, spawnThreat()],
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
        }));
      }, i * 500);
    }
  }, [spawnThreat]);

  const updateGame = useCallback(() => {
    setGameState(prev => {
      if (!prev.gameRunning || prev.gameOver) return prev;

      const newState = { ...prev };
<<<<<<< HEAD
      const now = Date.now();
      
=======
      
      // Update threats
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      newState.threats = prev.threats.map(threat => ({
        ...threat,
        y: threat.stunned > 0 ? threat.y : threat.y + threat.speed,
        x: threat.stunned > 0 ? threat.x : threat.x + threat.direction,
        stunned: Math.max(0, threat.stunned - 1),
      })).filter(threat => {
        if (threat.y > CANVAS_HEIGHT) {
          newState.health -= threat.damage;
          newState.accuracy = Math.max(0, newState.accuracy - 5);
<<<<<<< HEAD
          if (newState.health <= 0) {
            newState.gameOver = true;
            newState.gameRunning = false;
            setHasStarted(false);
            setGamesPlayed(p => p + 1);
            setTotalScore(p => p + newState.score);
            if (newState.score > highScore) {
              setHighScore(newState.score);
              localStorage.setItem("cyberGameHighScore", newState.score.toString());
              // Show toast for new high score in effect
            }
            

            // Send game completion data to backend
            if (sessionId && playerName) {
              GameService.completeGameSession(sessionId, {
                score: newState.score,
                level: newState.level,
                wave: newState.wave,
                xpEarned: Math.floor(newState.score / 10) + (newState.level * 50) + (newState.wave * 25),
                stats: {
                  threatsKilled: newState.threatsKilled,
                  accuracy: newState.accuracy,
                  moneyEarned: newState.money,
                  defensesPlaced: newState.defenses.length
                }
              }).catch(error => {
                console.error("Failed to send game completion data:", error);
              });

              // Update player stats in MongoDB for scoreboard using stored playerId
              const playerId = localStorage.getItem('playerId');
              if (playerId) {
                updatePlayerStats(
                  playerId,
                  newState.score,
                  Math.floor(newState.score / 10) + (newState.level * 50) + (newState.wave * 25)
                ).catch(error => {
                  console.error("Failed to update player stats for scoreboard:", error);
                });
              }
            }
            
            // Show game over toast in effect
            if (onGameComplete) onGameComplete(newState.score, newState.level, newState.wave);
          }
=======
          // --- Persist stats in localStorage when game ends ---
if (newState.health <= 0) {
  newState.gameOver = true;
  newState.gameRunning = false;

  // Load previous stats
  const prevHighScore = Number(localStorage.getItem("cyberGameHighScore") || 0);
  const prevTotalGames = Number(localStorage.getItem("cyberGameTotalGames") || 0);
  const prevTotalScore = Number(localStorage.getItem("cyberGameTotalScore") || 0);

  // Save updated stats
  localStorage.setItem("cyberGameHighScore", Math.max(prevHighScore, newState.score).toString());
  localStorage.setItem("cyberGameTotalGames", (prevTotalGames + 1).toString());
  localStorage.setItem("cyberGameTotalScore", (prevTotalScore + newState.score).toString());

  toast({
    title: "System Breached! 💀",
    description: `Final Score: ${newState.score} | Threats Killed: ${newState.threatsKilled}`,
    variant: "destructive",
  });
  if (onGameComplete) {
    onGameComplete(newState.score, newState.level, newState.wave);
  }
}

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
          return false;
        }
        return threat.health > 0;
      });

<<<<<<< HEAD
      // NEW: Filter out towers whose lifespan has expired
      newState.defenses = prev.defenses.filter(defense => {
          return now - defense.createdAt < TOWER_LIFESPAN;
      });

      // NEW: Update the timer for the oldest tower
      if (newState.defenses.length > 0) {
          const oldestTower = newState.defenses[0];
          const timeRemaining = TOWER_LIFESPAN - (now - oldestTower.createdAt);
          setOldestTowerTimeLeft(timeRemaining);
      } else {
          setOldestTowerTimeLeft(TOWER_LIFESPAN);
      }

      newState.defenses = newState.defenses.map(defense => ({
=======
      // Update defenses
      newState.defenses = prev.defenses.map(defense => ({
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
        ...defense,
        cooldown: Math.max(0, defense.cooldown - 1),
      }));

<<<<<<< HEAD
      newState.defenses.forEach(defense => {
        if (defense.cooldown === 0) {
          const nearbyThreats = newState.threats.filter(threat => Math.sqrt(Math.pow(threat.x - defense.x, 2) + Math.pow(threat.y - defense.y, 2)) <= defense.range);
          if (nearbyThreats.length > 0) {
            nearbyThreats.forEach(target => {
              // --- LOGIC RESTORED ---
              const actualDamage = defense.damage;
              target.health -= actualDamage;

              if (defense.type === 'honeypot') {
                target.stunned = 30;
              } else if (defense.type === 'scanner' && nearbyThreats.length > 1) {
=======
      // Defense attacks
      newState.defenses.forEach(defense => {
        if (defense.cooldown === 0) {
          const nearbyThreats = newState.threats.filter(threat => {
            const distance = Math.sqrt(
              Math.pow(threat.x - defense.x, 2) + Math.pow(threat.y - defense.y, 2)
            );
            return distance <= defense.range;
          });

          if (nearbyThreats.length > 0) {
            nearbyThreats.forEach(target => {
              const actualDamage = defense.damage;
              target.health -= actualDamage;
              
              // Special effects
              if (defense.type === 'honeypot') {
                target.stunned = 30; // Slow effect
              } else if (defense.type === 'scanner' && nearbyThreats.length > 1) {
                // Area damage for scanner
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
                nearbyThreats.slice(1, 3).forEach(secondary => {
                  secondary.health -= Math.floor(actualDamage * 0.3);
                });
              }
<<<<<<< HEAD

              defense.cooldown = defense.maxCooldown;

              setParticles(p => [...p, {
                x: defense.x, y: defense.y, vx: (target.x - defense.x) * 0.1, vy: (target.y - defense.y) * 0.1, life: 30, color: defense.color, size: 5,
=======
              
              defense.cooldown = defense.maxCooldown;
              
              // Create particles for attack effect
              setParticles(prev => [...prev, {
                x: defense.x,
                y: defense.y,
                vx: (target.x - defense.x) * 0.1,
                vy: (target.y - defense.y) * 0.1,
                life: 30,
                color: defense.color,
                size: 5,
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
              }]);

              if (target.health <= 0) {
                const currentTime = Date.now();
                const timeSinceLastKill = currentTime - newState.lastKillTime;
<<<<<<< HEAD
=======
                
                // Combo system
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
                if (timeSinceLastKill < 2000) {
                  newState.comboMultiplier = Math.min(5, newState.comboMultiplier + 0.5);
                } else {
                  newState.comboMultiplier = 1;
                }
<<<<<<< HEAD

                const baseReward = target.reward * newState.level;
                const comboReward = Math.floor(baseReward * newState.comboMultiplier);

=======
                
                const baseReward = target.reward * newState.level;
                const comboReward = Math.floor(baseReward * newState.comboMultiplier);
                
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
                newState.score += comboReward;
                newState.money += target.reward;
                newState.threatsKilled++;
                newState.lastKillTime = currentTime;
                newState.accuracy = Math.min(100, newState.accuracy + 1);
<<<<<<< HEAD
                defense.kills = (defense.kills || 0) + 1;

=======
                
                // Level up defense
                defense.kills = (defense.kills || 0) + 1;
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
                if (defense.kills % 10 === 0) {
                  defense.level = (defense.level || 1) + 1;
                  defense.damage += 5;
                  defense.range += 10;
                }
<<<<<<< HEAD

                for (let i = 0; i < 12; i++) {
                  setParticles(p => [...p, {
                    x: target.x, y: target.y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, life: 25, color: newState.comboMultiplier > 1 ? '#ffaa00' : '#ffff00', size: newState.comboMultiplier > 1 ? 5 : 3,
                  }]);
                }

                // Show combo toast in effect
              }
              // --- END OF RESTORED LOGIC ---
=======
                
                // Create explosion particles
                for (let i = 0; i < 12; i++) {
                  setParticles(prev => [...prev, {
                    x: target.x,
                    y: target.y,
                    vx: (Math.random() - 0.5) * 6,
                    vy: (Math.random() - 0.5) * 6,
                    life: 25,
                    color: newState.comboMultiplier > 1 ? '#ffaa00' : '#ffff00',
                    size: newState.comboMultiplier > 1 ? 5 : 3,
                  }]);
                }
                
                // Combo notification
                if (newState.comboMultiplier > 2) {
                  toast({
                    title: `${newState.comboMultiplier.toFixed(1)}x COMBO! 🔥`,
                    description: `+${comboReward} points`,
                  });
                }
              }
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
            });
          }
        }
      });

<<<<<<< HEAD
      if (newState.threats.length === 0 && newState.nextWaveIn <= 0) {
        newState.wave++;
        newState.nextWaveIn = 180;
        spawnWave(newState.wave);
        if (newState.wave % 3 === 0) {
            newState.level++;
            newState.health = Math.min(newState.maxHealth, newState.health + 30);
            newState.money += 50;
            newState.maxHealth += 20;
            toast({
              title: `Level ${newState.level}! 🎉`,
              description: `Wave ${newState.wave} completed!`,
            });
=======
      // Check for next wave
      if (newState.threats.length === 0 && newState.nextWaveIn <= 0) {
        newState.wave++;
        newState.nextWaveIn = 180; // 3 seconds at 60 FPS
        spawnWave(newState.wave);
        
        // Level up every 3 waves
        if (newState.wave % 3 === 0) {
          newState.level++;
          newState.health = Math.min(newState.maxHealth, newState.health + 30);
          newState.money += 50;
          newState.maxHealth += 20;
          toast({
            title: `Level ${newState.level}! 🎉`,
            description: `Wave ${newState.wave} completed! +50 money, health restored & increased!`,
          });
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
        }
      } else if (newState.nextWaveIn > 0) {
        newState.nextWaveIn--;
      }

      return newState;
    });

<<<<<<< HEAD
    setParticles(prev => prev.map(p => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, life: p.life - 1 })).filter(p => p.life > 0));

  }, [spawnWave, toast, highScore, onGameComplete, sessionId, playerName]);

  const gameLoop = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const deltaTime = timestamp - lastTimeRef.current;

    if (deltaTime >= 1000 / GAME_SPEED) {
        updateGame();
        lastTimeRef.current = timestamp;
    }
    
    if (gameState.gameRunning && !gameState.gameOver) {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
=======
    // Update particles
    setParticles(prev => prev.map(particle => ({
      ...particle,
      x: particle.x + particle.vx,
      y: particle.y + particle.vy,
      life: particle.life - 1,
    })).filter(particle => particle.life > 0));

  }, [spawnWave, toast]);

  const gameLoop = useCallback((timestamp: number) => {
    if (timestamp - lastTimeRef.current >= 1000 / GAME_SPEED) {
      updateGame();
      lastTimeRef.current = timestamp;
    }
    if (gameState.gameRunning && !gameState.gameOver) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    }
  }, [updateGame, gameState.gameRunning, gameState.gameOver]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
<<<<<<< HEAD
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let i = 0; i < CANVAS_WIDTH; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, CANVAS_HEIGHT);
        ctx.stroke();
    }
    for (let i = 0; i < CANVAS_HEIGHT; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(CANVAS_WIDTH, i);
        ctx.stroke();
    }

    gameState.defenses.forEach(defense => {
        ctx.strokeStyle = defense.color + '40';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(defense.x, defense.y, defense.range, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.fillStyle = defense.color;
        ctx.fillRect(defense.x - defense.size / 2, defense.y - defense.size / 2, defense.size, defense.size);

        const lifespanPercent = Math.max(0, (TOWER_LIFESPAN - (Date.now() - defense.createdAt)) / TOWER_LIFESPAN);
        ctx.fillStyle = '#555';
        ctx.fillRect(defense.x - defense.size / 2, defense.y + defense.size / 2 + 5, defense.size, 4);
        ctx.fillStyle = '#34d399';
        ctx.fillRect(defense.x - defense.size / 2, defense.y + defense.size / 2 + 5, defense.size * lifespanPercent, 4);
    });

    gameState.threats.forEach(threat => {
=======

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let i = 0; i < CANVAS_WIDTH; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, CANVAS_HEIGHT);
      ctx.stroke();
    }
    for (let i = 0; i < CANVAS_HEIGHT; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(CANVAS_WIDTH, i);
      ctx.stroke();
    }

    // Draw defenses
    gameState.defenses.forEach(defense => {
      // Draw range circle
      ctx.strokeStyle = defense.color + '40';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(defense.x, defense.y, defense.range, 0, 2 * Math.PI);
      ctx.stroke();

      // Draw defense with level indicator
      ctx.fillStyle = defense.color;
      ctx.fillRect(
        defense.x - defense.size / 2,
        defense.y - defense.size / 2,
        defense.size,
        defense.size
      );

      // Draw level indicator
      if ((defense.level || 1) > 1) {
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText((defense.level || 1).toString(), defense.x, defense.y + 4);
      }

      // Draw defense type icon
      ctx.fillStyle = '#000000';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      const icon = defense.type === 'firewall' ? 'F' : defense.type === 'antivirus' ? 'A' : 
                   defense.type === 'encryption' ? 'E' : defense.type === 'backup' ? 'B' :
                   defense.type === 'scanner' ? 'S' : 'H';
      ctx.fillText(icon, defense.x, defense.y - 5);

      // Draw cooldown indicator
      if (defense.cooldown > 0) {
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(
          defense.x - defense.size / 2,
          defense.y - defense.size / 2 - 15,
          (defense.size * defense.cooldown) / defense.maxCooldown,
          4
        );
      }

      // Draw kill count
      if ((defense.kills || 0) > 0) {
        ctx.fillStyle = '#ffff00';
        ctx.font = '8px Arial';
        ctx.fillText(`${defense.kills}`, defense.x + defense.size/2 - 8, defense.y - defense.size/2 + 12);
      }
    });

    // Draw threats
    gameState.threats.forEach(threat => {
      // Draw stunned effect
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      if (threat.stunned > 0) {
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(threat.x, threat.y, threat.size / 2 + 5, 0, 2 * Math.PI);
        ctx.stroke();
      }
<<<<<<< HEAD

=======
      
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      ctx.fillStyle = threat.color;
      ctx.beginPath();
      ctx.arc(threat.x, threat.y, threat.size / 2, 0, 2 * Math.PI);
      ctx.fill();
<<<<<<< HEAD
=======

      // Draw threat type indicator
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      ctx.fillStyle = '#ffffff';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(threat.type.charAt(0).toUpperCase(), threat.x, threat.y + 3);

<<<<<<< HEAD
=======
      // Draw health bar
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      const healthPercentage = threat.health / threat.maxHealth;
      ctx.fillStyle = '#ff0000';
      ctx.fillRect(threat.x - threat.size / 2, threat.y - threat.size / 2 - 12, threat.size, 4);
      ctx.fillStyle = healthPercentage > 0.5 ? '#00ff00' : healthPercentage > 0.25 ? '#ffff00' : '#ff0000';
<<<<<<< HEAD
      ctx.fillRect(threat.x - threat.size / 2, threat.y - threat.size / 2 - 12, threat.size * healthPercentage, 4);
    });

=======
      ctx.fillRect(
        threat.x - threat.size / 2,
        threat.y - threat.size / 2 - 12,
        threat.size * healthPercentage,
        4
      );
    });

    // Draw particles
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    particles.forEach(particle => {
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = particle.life / 30;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, 2 * Math.PI);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

<<<<<<< HEAD
=======
    // Draw placement preview
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    if (gameState.gameRunning && !gameState.gameOver) {
      const config = defenseTypes[selectedDefense];
      ctx.strokeStyle = config.color + '80';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mousePos.x, mousePos.y, config.range, 0, 2 * Math.PI);
      ctx.stroke();
<<<<<<< HEAD
      ctx.fillStyle = config.color + '80';
      ctx.fillRect(mousePos.x - config.size / 2, mousePos.y - config.size / 2, config.size, config.size);
    }

    if (gameState.gameOver) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
=======
      
      ctx.fillStyle = config.color + '80';
      ctx.fillRect(
        mousePos.x - config.size / 2,
        mousePos.y - config.size / 2,
        config.size,
        config.size
      );
    }

    // Draw game over screen
    if (gameState.gameOver) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      ctx.fillStyle = '#ff0000';
      ctx.font = '48px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 50);
<<<<<<< HEAD
=======
      
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      ctx.fillStyle = '#ffffff';
      ctx.font = '24px Arial';
      ctx.fillText(`Final Score: ${gameState.score}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
      ctx.fillText(`Level: ${gameState.level}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 30);
      ctx.fillText(`Wave: ${gameState.wave}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 60);
    }
<<<<<<< HEAD

  }, [gameState, particles, selectedDefense, mousePos, defenseTypes]);
=======
  }, [gameState, particles, selectedDefense, mousePos]);
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
<<<<<<< HEAD
=======
      // Set the internal size to match the display size
      const rect = canvas.getBoundingClientRect();
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      canvas.width = CANVAS_WIDTH;
      canvas.height = CANVAS_HEIGHT;
    }
    draw();
  }, [draw]);

  useEffect(() => {
    if (gameState.gameRunning && !gameState.gameOver) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
<<<<<<< HEAD
    } else {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
=======
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    }
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState.gameRunning, gameState.gameOver, gameLoop]);

<<<<<<< HEAD
  const startGame = async () => {
    setHasStarted(true);
    
    // Create game session in backend
    if (playerName) {
      try {
        const session = await GameService.recordGameSession({
          playerId: 'temp-player-id', // This would be replaced with actual player ID
          playerName: playerName,
          score: 0,
          level: 1,
          wave: 1,
          xpEarned: 0,
          stats: {
            threatsKilled: 0,
            accuracy: 100,
            moneyEarned: 0,
            defensesPlaced: 0
          }
        });
        setSessionId(session.id);
      } catch (error) {
        console.error("Failed to create game session:", error);
        toast({
          title: "Warning",
          description: "Could not connect to server. Game data will not be saved.",
          variant: "destructive"
        });
      }
    }
    
    setGameState(prev => ({
      ...prev,
=======
  const startGame = () => {
    setGameState({
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      score: 0,
      level: 1,
      health: 100,
      maxHealth: 100,
      threats: [],
      defenses: [],
<<<<<<< HEAD
=======
      powerUps: [],
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      gameRunning: true,
      gameOver: false,
      wave: 1,
      nextWaveIn: 60,
      money: 100,
<<<<<<< HEAD
    }));
    setParticles([]);
    spawnWave(1);
  // Show game start toast in effect
// Toast side effects
useEffect(() => {
  if (gameState.gameRunning && !gameState.gameOver && hasStarted) {
=======
      threatsKilled: 0,
      accuracy: 100,
      comboMultiplier: 1,
      lastKillTime: 0,
    });
    setParticles([]);
    spawnWave(1);
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    toast({
      title: "System Defense Activated! 🚀",
      description: "Protect your network from cyber threats!",
    });
<<<<<<< HEAD
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [hasStarted]);

useEffect(() => {
  if (gameState.gameOver && hasStarted === false) {
    toast({ title: "System Breached! 💀", description: `Final Score: ${gameState.score}`, variant: "destructive" });
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [gameState.gameOver, hasStarted]);

const prevHighScore = useRef(highScore);
useEffect(() => {
  if (gameState.score > prevHighScore.current) {
    toast({ title: "🏆 New High Score!", description: `You've set a new record: ${gameState.score}` });
    prevHighScore.current = gameState.score;
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [gameState.score]);

const prevCombo = useRef(1);
useEffect(() => {
  if (gameState.comboMultiplier > 2 && gameState.comboMultiplier !== prevCombo.current) {
    toast({
      title: `${gameState.comboMultiplier.toFixed(1)}x COMBO! 🔥`,
      description: `+${Math.floor(gameState.comboMultiplier)} points`,
    });
    prevCombo.current = gameState.comboMultiplier;
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [gameState.comboMultiplier]);
  };

  const togglePause = () => {
=======
  };

  const pauseGame = () => {
    if (gameState.gameRunning && !gameState.gameOver) {
  persistStats(gameState.score);
}
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    setGameState(prev => ({ ...prev, gameRunning: !prev.gameRunning }));
  };

  const resetGame = () => {
<<<<<<< HEAD
    setHasStarted(false);
=======
    if (gameState.gameRunning && !gameState.gameOver) {
  persistStats(gameState.score);
}
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    setGameState({
      score: 0,
      level: 1,
      health: 100,
      maxHealth: 100,
      threats: [],
      defenses: [],
      powerUps: [],
      gameRunning: false,
      gameOver: false,
      wave: 1,
      nextWaveIn: 0,
      money: 100,
      threatsKilled: 0,
      accuracy: 100,
      comboMultiplier: 1,
      lastKillTime: 0,
    });
    setParticles([]);
<<<<<<< HEAD
    setSessionId(null);
=======
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
  };

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!gameState.gameRunning || gameState.gameOver) return;
<<<<<<< HEAD
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const tooClose = gameState.defenses.some(d => Math.sqrt(Math.pow(d.x - x, 2) + Math.pow(d.y - y, 2)) < 50);
=======

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Check if position is valid (not too close to other defenses)
    const tooClose = gameState.defenses.some(defense => {
      const distance = Math.sqrt(Math.pow(defense.x - x, 2) + Math.pow(defense.y - y, 2));
      return distance < 50;
    });

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    const canAfford = gameState.money >= defenseTypes[selectedDefense].cost;

    if (!tooClose && canAfford) {
      const newDefense: Defense = {
        id: Date.now().toString(),
        type: selectedDefense,
<<<<<<< HEAD
        x, y,
=======
        x,
        y,
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
        range: defenseTypes[selectedDefense].range,
        damage: defenseTypes[selectedDefense].damage,
        cooldown: 0,
        maxCooldown: defenseTypes[selectedDefense].cooldown,
        color: defenseTypes[selectedDefense].color,
        size: defenseTypes[selectedDefense].size,
        level: 1,
        kills: 0,
<<<<<<< HEAD
        createdAt: Date.now(),
      };
=======
      };

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
      setGameState(prev => ({
        ...prev,
        defenses: [...prev.defenses, newDefense],
        money: prev.money - defenseTypes[selectedDefense].cost,
      }));
<<<<<<< HEAD
      toast({ title: `${selectedDefense.charAt(0).toUpperCase() + selectedDefense.slice(1)} Deployed! 🛡️` });
    } else if (!canAfford) {
      toast({ title: "Insufficient Funds 💰", variant: "destructive" });
    } else {
      toast({ title: "Invalid Position ❌", variant: "destructive" });
=======
      
      toast({
        title: `${selectedDefense.charAt(0).toUpperCase() + selectedDefense.slice(1)} Deployed! 🛡️`,
        description: `Cost: ${defenseTypes[selectedDefense].cost} money`,
      });
    } else if (!canAfford) {
      toast({
        title: "Insufficient Funds 💰",
        description: `Need ${defenseTypes[selectedDefense].cost} money`,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Invalid Position ❌",
        description: "Too close to another defense",
        variant: "destructive",
      });
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    }
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
<<<<<<< HEAD
=======

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
    setMousePos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Cyber Defense Game
          </CardTitle>
<<<<<<< HEAD
        </div>
        {gameState.defenses.length > 0 && (
            <div className="space-y-1 mt-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Timer className="h-3 w-3" /> Oldest Tower Lifespan</span>
                    <span>{Math.ceil(oldestTowerTimeLeft / 1000)}s</span>
                </div>
                <Progress value={(oldestTowerTimeLeft / TOWER_LIFESPAN) * 100} className="h-1" />
            </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        
        <div className="border border-border rounded-lg p-4 space-y-4">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{gameState.score}</div>
              <div className="text-sm text-muted-foreground">Score</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500 flex items-center justify-center gap-1">
                <Coins className="h-4 w-4" />
                {gameState.money}
              </div>
              <div className="text-sm text-muted-foreground">Money</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-500">{gameState.health}</div>
              <div className="text-sm text-muted-foreground">Health</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-500">{gameState.level}</div>
              <div className="text-sm text-muted-foreground">Level</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-500">{gameState.wave}</div>
              <div className="text-sm text-muted-foreground">Wave</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-500 flex items-center justify-center gap-1">
                <Target className="h-4 w-4" />
                {gameState.accuracy}%
              </div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center bg-muted/50 rounded-lg p-3">
              <div className="text-lg font-bold text-orange-500">{gameState.threatsKilled}</div>
              <div className="text-xs text-muted-foreground">Threats Eliminated</div>
            </div>
            <div className="text-center bg-muted/50 rounded-lg p-3">
              <div className="text-lg font-bold text-red-500 flex items-center justify-center gap-1">
                {gameState.comboMultiplier > 1 && <Flame className="h-4 w-4" />}
                {gameState.comboMultiplier.toFixed(1)}x
              </div>
              <div className="text-xs text-muted-foreground">Combo Multiplier</div>
            </div>
            <div className="text-center bg-muted/50 rounded-lg p-3">
              <div className="text-lg font-bold text-cyan-500">{gameState.defenses.length}</div>
              <div className="text-xs text-muted-foreground">Active Defenses</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>System Health</span>
              <span>{gameState.health}/{gameState.maxHealth}</span>
            </div>
            <Progress value={(gameState.health / gameState.maxHealth) * 100} className="h-2" />
          </div>
        </div>

=======
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="bg-gradient-cyber text-black">
              Score: {gameState.score}
            </Badge>
            <Badge variant="outline" className="bg-gradient-safe text-black">
              Level: {gameState.level}
            </Badge>
            <Badge variant="outline" className="bg-gradient-threat text-black">
              Wave: {gameState.wave}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Game Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{gameState.score}</div>
            <div className="text-sm text-muted-foreground">Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-500 flex items-center justify-center gap-1">
              <Coins className="h-4 w-4" />
              {gameState.money}
            </div>
            <div className="text-sm text-muted-foreground">Money</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-500">{gameState.health}</div>
            <div className="text-sm text-muted-foreground">Health</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500">{gameState.level}</div>
            <div className="text-sm text-muted-foreground">Level</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-500">{gameState.wave}</div>
            <div className="text-sm text-muted-foreground">Wave</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-500 flex items-center justify-center gap-1">
              <Target className="h-4 w-4" />
              {gameState.accuracy}%
            </div>
            <div className="text-sm text-muted-foreground">Accuracy</div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-orange-500">{gameState.threatsKilled}</div>
            <div className="text-xs text-muted-foreground">Threats Eliminated</div>
          </div>
          <div className="text-center bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-red-500 flex items-center justify-center gap-1">
              {gameState.comboMultiplier > 1 && <Flame className="h-4 w-4" />}
              {gameState.comboMultiplier.toFixed(1)}x
            </div>
            <div className="text-xs text-muted-foreground">Combo Multiplier</div>
          </div>
          <div className="text-center bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-cyan-500">{gameState.defenses.length}</div>
            <div className="text-xs text-muted-foreground">Active Defenses</div>
          </div>
        </div>

        {/* Health Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>System Health</span>
            <span>{gameState.health}/{gameState.maxHealth}</span>
          </div>
          <Progress value={(gameState.health / gameState.maxHealth) * 100} className="h-2" />
        </div>

        {/* Defense Selection */}
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Select Defense Tool:</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {Object.entries(defenseTypes).map(([type, config]) => {
              const canAfford = gameState.money >= config.cost;
              return (
                <Button
                  key={type}
                  variant={selectedDefense === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDefense(type as keyof typeof defenseTypes)}
                  className={`flex flex-col h-auto p-3 relative ${!canAfford ? 'opacity-50' : ''}`}
                  disabled={!canAfford && gameState.gameRunning}
                >
                  <div className="font-medium capitalize">{type}</div>
                  <div className="text-xs text-muted-foreground">
                    💰 {config.cost} | ⚔️ {config.damage} | 📡 {config.range}
                  </div>
                  <div className="text-xs text-muted-foreground italic">
                    {config.description}
                  </div>
                  {!canAfford && gameState.gameRunning && (
                    <div className="absolute top-1 right-1 text-red-500 text-xs">💸</div>
                  )}
                </Button>
              );
            })}
          </div>
        </div>
<<<<<<< HEAD
        
=======

        {/* Game Canvas */}
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
        <div className="relative border border-border rounded-lg overflow-hidden">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="cursor-crosshair"
            onClick={handleCanvasClick}
            onMouseMove={handleMouseMove}
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </div>
<<<<<<< HEAD
        
        <div className="flex items-center justify-center gap-4">
          {!hasStarted && !gameState.gameOver ? (
=======

        {/* Game Controls */}
        <div className="flex items-center justify-center gap-4">
          {!gameState.gameRunning && !gameState.gameOver && (
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
            <Button onClick={startGame} className="bg-gradient-cyber hover:shadow-cyber">
              <Play className="h-4 w-4 mr-2" />
              Start Game
            </Button>
<<<<<<< HEAD
          ) : (
            !gameState.gameOver && (
              <Button onClick={togglePause} variant="outline">
                {gameState.gameRunning ? (
                  <><Pause className="h-4 w-4 mr-2" /> Pause</>
                ) : (
                  <><Play className="h-4 w-4 mr-2" /> Resume</>
                )}
              </Button>
            )
          )}
          
          {(hasStarted || gameState.gameOver) && (
             <Button onClick={resetGame} variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
             </Button>
          )}
        </div>
        
        <div className="text-center text-sm text-muted-foreground space-y-1">
          <p>🎮 Click to place defenses • 🛡️ Protect your network from cyber threats</p>
          <p>💡 Towers have a 25-second lifespan! Place them strategically.</p>
=======
          )}
          
          {gameState.gameRunning && (
            <Button onClick={pauseGame} variant="outline">
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
          )}
          
          <Button onClick={resetGame} variant="outline">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>

        {/* Game Info */}
        <div className="text-center text-sm text-muted-foreground space-y-1">
          <p>🎮 Click to place defenses • 🛡️ Protect your network from cyber threats</p>
          <p>💡 Build combos for bonus points • 📈 Defenses level up with kills</p>
          <p>🎯 Different threats have different speeds and rewards • 💰 Manage your budget wisely</p>
          {gameState.gameRunning && gameState.nextWaveIn > 0 && (
            <p className="text-yellow-500 font-medium">⏱️ Next wave in: {Math.ceil(gameState.nextWaveIn / 60)}s</p>
          )}
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
        </div>
      </CardContent>
    </Card>
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
